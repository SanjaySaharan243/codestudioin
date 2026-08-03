-- 1. Roles moved out of profiles into a server-only table
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('free','premium','admin');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own roles" ON public.user_roles;
CREATE POLICY "Users can view own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Site owner can view all roles" ON public.user_roles;
CREATE POLICY "Site owner can view all roles" ON public.user_roles
  FOR SELECT TO authenticated USING (public.is_site_owner());

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- Carry over existing non-free tiers
INSERT INTO public.user_roles (user_id, role)
SELECT p.user_id, p.role::public.app_role
FROM public.profiles p
WHERE p.user_id IS NOT NULL AND p.role IN ('premium','admin')
ON CONFLICT (user_id, role) DO NOTHING;

-- 2. Attach the guard triggers that were defined but never wired up
DROP TRIGGER IF EXISTS profiles_guard_role_trg ON public.profiles;
CREATE TRIGGER profiles_guard_role_trg
  BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.profiles_guard_role();

DROP TRIGGER IF EXISTS resume_reviews_guard_tier_trg ON public.resume_reviews;
CREATE TRIGGER resume_reviews_guard_tier_trg
  BEFORE INSERT OR UPDATE ON public.resume_reviews
  FOR EACH ROW EXECUTE FUNCTION public.resume_reviews_guard_tier();

-- 3. User-submitted interview experiences
CREATE TABLE IF NOT EXISTS public.interview_experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_slug text NOT NULL,
  user_id uuid,
  display_name text,
  role text NOT NULL,
  batch_year text NOT NULL,
  rounds_description text NOT NULL,
  tips text,
  outcome text NOT NULL DEFAULT 'pending',
  approved boolean NOT NULL DEFAULT false,
  rejected boolean NOT NULL DEFAULT false,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ie_outcome_chk CHECK (outcome IN ('selected','rejected','pending')),
  CONSTRAINT ie_role_len CHECK (char_length(role) BETWEEN 2 AND 120),
  CONSTRAINT ie_batch_len CHECK (char_length(batch_year) BETWEEN 4 AND 9),
  CONSTRAINT ie_rounds_len CHECK (char_length(rounds_description) BETWEEN 40 AND 8000),
  CONSTRAINT ie_tips_len CHECK (tips IS NULL OR char_length(tips) <= 4000),
  CONSTRAINT ie_name_len CHECK (display_name IS NULL OR char_length(display_name) <= 80),
  CONSTRAINT ie_slug_len CHECK (char_length(company_slug) BETWEEN 1 AND 120)
);

CREATE INDEX IF NOT EXISTS interview_experiences_slug_idx
  ON public.interview_experiences (company_slug, submitted_at DESC);

GRANT SELECT, INSERT ON public.interview_experiences TO authenticated;
GRANT SELECT ON public.interview_experiences TO anon;
GRANT ALL ON public.interview_experiences TO service_role;

ALTER TABLE public.interview_experiences ENABLE ROW LEVEL SECURITY;

-- Published = approved, or 24h elapsed with no rejection (auto-publish)
DROP POLICY IF EXISTS "Published experiences are public" ON public.interview_experiences;
CREATE POLICY "Published experiences are public" ON public.interview_experiences
  FOR SELECT TO anon, authenticated
  USING (rejected = false AND (approved = true OR submitted_at < now() - interval '24 hours'));

DROP POLICY IF EXISTS "Users can view own experiences" ON public.interview_experiences;
CREATE POLICY "Users can view own experiences" ON public.interview_experiences
  FOR SELECT TO authenticated USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Signed-in users can submit experiences" ON public.interview_experiences;
CREATE POLICY "Signed-in users can submit experiences" ON public.interview_experiences
  FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND approved = false AND rejected = false);

DROP POLICY IF EXISTS "Site owner can moderate experiences" ON public.interview_experiences;
CREATE POLICY "Site owner can moderate experiences" ON public.interview_experiences
  FOR ALL TO authenticated USING (public.is_site_owner()) WITH CHECK (public.is_site_owner());

CREATE TRIGGER interview_experiences_updated_at
  BEFORE UPDATE ON public.interview_experiences
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 4. Freshness signal on company problem data
ALTER TABLE public.company_problems
  ADD COLUMN IF NOT EXISTS last_updated timestamptz NOT NULL DEFAULT now();

CREATE OR REPLACE FUNCTION public.touch_last_updated()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.last_updated = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS company_problems_touch ON public.company_problems;
CREATE TRIGGER company_problems_touch
  BEFORE INSERT OR UPDATE ON public.company_problems
  FOR EACH ROW EXECUTE FUNCTION public.touch_last_updated();

-- 5. Input-length limits and safe URL enforcement
ALTER TABLE public.problem_notes DROP CONSTRAINT IF EXISTS problem_notes_note_len;
ALTER TABLE public.problem_notes ADD CONSTRAINT problem_notes_note_len
  CHECK (char_length(note) <= 10000);
ALTER TABLE public.problem_notes DROP CONSTRAINT IF EXISTS problem_notes_name_len;
ALTER TABLE public.problem_notes ADD CONSTRAINT problem_notes_name_len
  CHECK (char_length(problem_name) <= 200);

ALTER TABLE public.routine_templates DROP CONSTRAINT IF EXISTS routine_templates_title_len;
ALTER TABLE public.routine_templates ADD CONSTRAINT routine_templates_title_len
  CHECK (char_length(title) <= 200);

ALTER TABLE public.routine_tasks DROP CONSTRAINT IF EXISTS routine_tasks_title_len;
ALTER TABLE public.routine_tasks ADD CONSTRAINT routine_tasks_title_len
  CHECK (char_length(title) <= 200);

ALTER TABLE public.weekly_tasks DROP CONSTRAINT IF EXISTS weekly_tasks_title_len;
ALTER TABLE public.weekly_tasks ADD CONSTRAINT weekly_tasks_title_len
  CHECK (char_length(title) <= 200);

ALTER TABLE public.problem_progress DROP CONSTRAINT IF EXISTS problem_progress_name_len;
ALTER TABLE public.problem_progress ADD CONSTRAINT problem_progress_name_len
  CHECK (char_length(problem_name) <= 200);

ALTER TABLE public.success_stories DROP CONSTRAINT IF EXISTS success_stories_linkedin_https;
ALTER TABLE public.success_stories ADD CONSTRAINT success_stories_linkedin_https
  CHECK (linkedin_url ~* '^https://([a-z0-9-]+\.)?linkedin\.com/');
ALTER TABLE public.success_stories DROP CONSTRAINT IF EXISTS success_stories_story_len;
ALTER TABLE public.success_stories ADD CONSTRAINT success_stories_story_len
  CHECK (char_length(story) <= 5000);

-- 6. Helper functions should not be callable anonymously
REVOKE ALL ON FUNCTION public.is_site_owner() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_site_owner() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.get_firebase_uid() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_firebase_uid() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.has_active_subscription(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_active_subscription(text) TO authenticated, service_role;