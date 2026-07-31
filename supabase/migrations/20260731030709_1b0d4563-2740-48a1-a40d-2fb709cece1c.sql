CREATE TABLE IF NOT EXISTS public.company_problems (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company text NOT NULL,
  sheet_type text NOT NULL,
  problem_id text NOT NULL,
  title text NOT NULL,
  url text,
  difficulty text,
  acceptance_pct text,
  frequency_pct text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.company_problems TO anon, authenticated;
GRANT ALL ON public.company_problems TO service_role;

ALTER TABLE public.company_problems ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Company problems are publicly readable"
ON public.company_problems FOR SELECT TO anon, authenticated USING (true);

CREATE UNIQUE INDEX IF NOT EXISTS company_problems_unique
  ON public.company_problems (company, sheet_type, problem_id);
CREATE INDEX IF NOT EXISTS company_problems_company_idx
  ON public.company_problems (company, sheet_type);

CREATE OR REPLACE VIEW public.companies_index
WITH (security_invoker = true) AS
SELECT company,
       sheet_type,
       count(*)::bigint AS problem_count
FROM public.company_problems
GROUP BY company, sheet_type;

GRANT SELECT ON public.companies_index TO anon, authenticated;

CREATE TABLE IF NOT EXISTS public.user_problem_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  problem_id text NOT NULL,
  company text,
  solved boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, problem_id)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_problem_progress TO authenticated;
GRANT ALL ON public.user_problem_progress TO service_role;

ALTER TABLE public.user_problem_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own problem progress"
ON public.user_problem_progress FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own problem progress"
ON public.user_problem_progress FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own problem progress"
ON public.user_problem_progress FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own problem progress"
ON public.user_problem_progress FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TRIGGER user_problem_progress_updated_at
BEFORE UPDATE ON public.user_problem_progress
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();