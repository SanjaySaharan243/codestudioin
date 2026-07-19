
-- Extend jobs table with new columns
ALTER TABLE public.jobs
  ADD COLUMN IF NOT EXISTS external_id text,
  ADD COLUMN IF NOT EXISTS company_domain text,
  ADD COLUMN IF NOT EXISTS company_type text,
  ADD COLUMN IF NOT EXISTS role_category text,
  ADD COLUMN IF NOT EXISTS city text,
  ADD COLUMN IF NOT EXISTS location_type text,
  ADD COLUMN IF NOT EXISTS salary_display text,
  ADD COLUMN IF NOT EXISTS salary_min integer,
  ADD COLUMN IF NOT EXISTS salary_max integer,
  ADD COLUMN IF NOT EXISTS is_internship boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS has_ppo boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_faang boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_active boolean DEFAULT true;

CREATE UNIQUE INDEX IF NOT EXISTS jobs_external_id_key ON public.jobs(external_id) WHERE external_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_jobs_active_posted ON public.jobs(is_active, posted_date DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_city ON public.jobs(city);

-- Extend automation_logs
ALTER TABLE public.automation_logs
  ADD COLUMN IF NOT EXISTS status text,
  ADD COLUMN IF NOT EXISTS jobs_added integer DEFAULT 0,
  ADD COLUMN IF NOT EXISTS error_message text,
  ADD COLUMN IF NOT EXISTS completed_at timestamptz;

-- job_clicks analytics table
CREATE TABLE IF NOT EXISTS public.job_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid REFERENCES public.jobs(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  clicked_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.job_clicks TO anon, authenticated;
GRANT ALL ON public.job_clicks TO service_role;

ALTER TABLE public.job_clicks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can log a job click"
  ON public.job_clicks FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Owner reads job clicks"
  ON public.job_clicks FOR SELECT
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'sanjaysaharan243@gmail.com');

CREATE INDEX IF NOT EXISTS idx_job_clicks_job ON public.job_clicks(job_id);
CREATE INDEX IF NOT EXISTS idx_job_clicks_time ON public.job_clicks(clicked_at DESC);
