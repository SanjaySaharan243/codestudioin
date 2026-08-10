-- 1) Prevent self-granting premium: column-level UPDATE grants on profiles
REVOKE UPDATE ON public.profiles FROM authenticated;
GRANT UPDATE (name, avatar_url, college_name, current_study, email, branch, year, updated_at) ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

-- 2) Lock down SECURITY DEFINER helpers from direct API execution
REVOKE ALL ON FUNCTION public.get_firebase_uid() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.has_active_subscription(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.is_site_owner() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_site_owner() TO authenticated;
REVOKE ALL ON FUNCTION public.prevent_role_self_update() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.profiles_guard_role() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.resume_reviews_guard_tier() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.touch_last_updated() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;

-- 3) Validate LinkedIn URLs on success stories (scheme + host allowlist)
UPDATE public.success_stories
SET linkedin_url = 'https://www.linkedin.com/'
WHERE linkedin_url IS NOT NULL
  AND linkedin_url !~* '^https://([a-z0-9-]+\.)?linkedin\.com/';

ALTER TABLE public.success_stories
  ADD CONSTRAINT success_stories_linkedin_url_https
  CHECK (linkedin_url ~* '^https://([a-z0-9-]+\.)?linkedin\.com/' AND char_length(linkedin_url) <= 500);

-- 4) Length limits to prevent storage abuse
ALTER TABLE public.problem_notes
  ADD CONSTRAINT problem_notes_note_length CHECK (char_length(note) <= 10000),
  ADD CONSTRAINT problem_notes_name_length CHECK (char_length(problem_name) <= 200);
ALTER TABLE public.routine_tasks
  ADD CONSTRAINT routine_tasks_title_length CHECK (char_length(title) <= 200);
ALTER TABLE public.routine_templates
  ADD CONSTRAINT routine_templates_title_length CHECK (char_length(title) <= 200),
  ADD CONSTRAINT routine_templates_desc_length CHECK (description IS NULL OR char_length(description) <= 2000);
ALTER TABLE public.weekly_tasks
  ADD CONSTRAINT weekly_tasks_title_length CHECK (char_length(title) <= 200);
ALTER TABLE public.problem_progress
  ADD CONSTRAINT problem_progress_name_length CHECK (char_length(problem_name) <= 200);
ALTER TABLE public.success_stories
  ADD CONSTRAINT success_stories_story_length CHECK (char_length(story) <= 5000);