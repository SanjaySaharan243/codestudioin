CREATE TABLE IF NOT EXISTS public.student_profiles (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL UNIQUE,
  graduation_year text,
  target_role text,
  target_companies text[] NOT NULL DEFAULT '{}',
  skill_level text,
  weekly_hours integer,
  placement_timeline text,
  preferred_language text,
  weekly_goal_problems integer NOT NULL DEFAULT 15,
  onboarding_completed boolean NOT NULL DEFAULT false,
  onboarding_skipped boolean NOT NULL DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.student_profiles TO authenticated;
GRANT ALL ON public.student_profiles TO service_role;

ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view their own goals"
  ON public.student_profiles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Students can create their own goals"
  ON public.student_profiles FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Students can update their own goals"
  ON public.student_profiles FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Students can delete their own goals"
  ON public.student_profiles FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS student_profiles_user_id_idx ON public.student_profiles (user_id);

CREATE TRIGGER update_student_profiles_updated_at
  BEFORE UPDATE ON public.student_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();