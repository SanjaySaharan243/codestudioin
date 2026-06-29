-- Jobs table
CREATE TABLE IF NOT EXISTS public.jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id text UNIQUE NOT NULL,
  job_title text NOT NULL,
  company_name text,
  location text,
  description text,
  apply_url text,
  skills text[] DEFAULT '{}',
  posted_date timestamptz,
  source text DEFAULT 'jsearch',
  category text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.jobs TO anon, authenticated;
GRANT ALL ON public.jobs TO service_role;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Jobs are publicly readable" ON public.jobs FOR SELECT USING (true);

CREATE INDEX IF NOT EXISTS idx_jobs_posted_date ON public.jobs(posted_date DESC);

-- AI Daily Challenge table (separate from existing daily_challenges)
CREATE TABLE IF NOT EXISTS public.daily_challenge_ai (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_date date UNIQUE NOT NULL,
  title text NOT NULL,
  difficulty text,
  link text,
  tags text[] DEFAULT '{}',
  ai_summary text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.daily_challenge_ai TO anon, authenticated;
GRANT ALL ON public.daily_challenge_ai TO service_role;
ALTER TABLE public.daily_challenge_ai ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Daily challenges publicly readable" ON public.daily_challenge_ai FOR SELECT USING (true);

-- Automation logs
CREATE TABLE IF NOT EXISTS public.automation_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  function_name text NOT NULL,
  started_at timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz,
  success boolean,
  result jsonb,
  error text
);
GRANT SELECT ON public.automation_logs TO authenticated;
GRANT ALL ON public.automation_logs TO service_role;
ALTER TABLE public.automation_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner can read automation logs" ON public.automation_logs
  FOR SELECT TO authenticated
  USING (auth.jwt() ->> 'email' = 'sanjaysaharan243@gmail.com');

CREATE INDEX IF NOT EXISTS idx_automation_logs_fn_time ON public.automation_logs(function_name, started_at DESC);