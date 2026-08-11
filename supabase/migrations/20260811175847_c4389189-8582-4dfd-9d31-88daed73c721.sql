-- 1. daily_challenges: keep solution_code / hint out of general reads.
REVOKE SELECT ON public.daily_challenges FROM authenticated, anon;
GRANT SELECT (id, challenge_date, title, difficulty, topic, problem_statement, examples, constraints, solved_count, created_at)
  ON public.daily_challenges TO authenticated;
GRANT ALL ON public.daily_challenges TO service_role;

-- Solutions and hints are released only after the caller recorded a submission.
CREATE OR REPLACE FUNCTION public.get_daily_challenge_solution(p_challenge_id uuid)
RETURNS TABLE (solution_code text, hint text)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.daily_challenge_submissions s
    WHERE s.challenge_id = p_challenge_id AND s.user_id = auth.uid()
  ) THEN
    RAISE EXCEPTION 'Submit your attempt first to unlock the solution';
  END IF;

  RETURN QUERY
  SELECT c.solution_code, c.hint FROM public.daily_challenges c WHERE c.id = p_challenge_id;
END;
$$;

REVOKE ALL ON FUNCTION public.get_daily_challenge_solution(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_daily_challenge_solution(uuid) FROM anon;
GRANT EXECUTE ON FUNCTION public.get_daily_challenge_solution(uuid) TO authenticated;

-- 2. job_clicks: a click can only be attributed to the caller (or stay anonymous).
DROP POLICY IF EXISTS "Anyone can log a job click" ON public.job_clicks;

CREATE POLICY "Users log their own job clicks"
ON public.job_clicks FOR INSERT TO anon, authenticated
WITH CHECK (user_id IS NULL OR user_id = auth.uid());

-- 3. Length ceilings on user-submitted text (resource exhaustion / data pollution).
ALTER TABLE public.success_stories
  DROP CONSTRAINT IF EXISTS success_stories_field_lengths,
  ADD CONSTRAINT success_stories_field_lengths
  CHECK (
    char_length(name) <= 120
    AND char_length(college_name) <= 200
    AND char_length(company_name) <= 120
    AND char_length(job_role) <= 120
    AND (package_lpa IS NULL OR char_length(package_lpa) <= 40)
  );

ALTER TABLE public.problems
  DROP CONSTRAINT IF EXISTS problems_field_lengths,
  ADD CONSTRAINT problems_field_lengths
  CHECK (
    char_length(title) <= 200
    AND (difficulty IS NULL OR char_length(difficulty) <= 20)
    AND (link IS NULL OR char_length(link) <= 500)
    AND (notes IS NULL OR char_length(notes) <= 10000)
  );

ALTER TABLE public.routines
  DROP CONSTRAINT IF EXISTS routines_field_lengths,
  ADD CONSTRAINT routines_field_lengths
  CHECK (
    char_length(title) <= 200
    AND (description IS NULL OR char_length(description) <= 2000)
    AND (time IS NULL OR char_length(time) <= 20)
  );

ALTER TABLE public.tasks
  DROP CONSTRAINT IF EXISTS tasks_field_lengths,
  ADD CONSTRAINT tasks_field_lengths
  CHECK (
    char_length(title) <= 200
    AND (week_day IS NULL OR char_length(week_day) <= 20)
  );