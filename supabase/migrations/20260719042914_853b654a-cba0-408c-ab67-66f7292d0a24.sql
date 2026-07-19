-- Required Data API grants for existing public tables
GRANT SELECT ON public.jobs TO anon, authenticated;
GRANT INSERT, UPDATE ON public.jobs TO service_role;
GRANT ALL ON public.jobs TO service_role;

GRANT INSERT ON public.job_clicks TO anon, authenticated;
GRANT SELECT ON public.job_clicks TO authenticated;
GRANT ALL ON public.job_clicks TO service_role;

GRANT INSERT, UPDATE ON public.automation_logs TO service_role;
GRANT SELECT ON public.automation_logs TO authenticated;
GRANT ALL ON public.automation_logs TO service_role;

-- Ensure job ingestion has a stable dedupe key
UPDATE public.jobs
SET external_id = COALESCE(NULLIF(external_id, ''), job_id, id::text)
WHERE external_id IS NULL OR external_id = '';

ALTER TABLE public.jobs ALTER COLUMN external_id SET NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS jobs_external_id_key ON public.jobs (external_id);

ALTER TABLE public.jobs ALTER COLUMN is_active SET DEFAULT true;
ALTER TABLE public.jobs ALTER COLUMN is_internship SET DEFAULT false;
ALTER TABLE public.jobs ALTER COLUMN has_ppo SET DEFAULT false;
ALTER TABLE public.jobs ALTER COLUMN is_faang SET DEFAULT false;

-- RLS policies requested for service-role writes and public reads
DROP POLICY IF EXISTS "Jobs are publicly readable" ON public.jobs;
CREATE POLICY "Jobs are publicly readable"
ON public.jobs
FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Service role can insert jobs" ON public.jobs;
CREATE POLICY "Service role can insert jobs"
ON public.jobs
FOR INSERT
TO service_role
WITH CHECK (true);

DROP POLICY IF EXISTS "Service role can update jobs" ON public.jobs;
CREATE POLICY "Service role can update jobs"
ON public.jobs
FOR UPDATE
TO service_role
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Owner can read automation logs" ON public.automation_logs;
CREATE POLICY "Owner can read automation logs"
ON public.automation_logs
FOR SELECT
TO authenticated
USING ((auth.jwt() ->> 'email') = 'sanjaysaharan243@gmail.com');

DROP POLICY IF EXISTS "Service role can insert automation logs" ON public.automation_logs;
CREATE POLICY "Service role can insert automation logs"
ON public.automation_logs
FOR INSERT
TO service_role
WITH CHECK (true);

DROP POLICY IF EXISTS "Service role can update automation logs" ON public.automation_logs;
CREATE POLICY "Service role can update automation logs"
ON public.automation_logs
FOR UPDATE
TO service_role
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can log a job click" ON public.job_clicks;
CREATE POLICY "Anyone can log a job click"
ON public.job_clicks
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Owner reads job clicks" ON public.job_clicks;
CREATE POLICY "Owner reads job clicks"
ON public.job_clicks
FOR SELECT
TO authenticated
USING ((auth.jwt() ->> 'email') = 'sanjaysaharan243@gmail.com');

-- Daily schedule: 2am IST = 20:30 UTC previous day
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

SELECT cron.unschedule(jobid)
FROM cron.job
WHERE jobname = 'fetch-real-jobs-daily-2am-ist';

SELECT cron.schedule(
  'fetch-real-jobs-daily-2am-ist',
  '30 20 * * *',
  $$
  SELECT net.http_post(
    url := 'https://urqslrtsjvutevpckzup.supabase.co/functions/v1/fetch-real-jobs',
    headers := '{"Content-Type":"application/json","apikey":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVycXNscnRzanZ1dGV2cGNrenVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxODI4MjUsImV4cCI6MjA4Mzc1ODgyNX0.dPWqEtcBcclOTsXnztjI0adCxIl8yfvDsyUT3iQImWg"}'::jsonb,
    body := jsonb_build_object('source', 'pg_cron', 'scheduled_at', now())
  ) AS request_id;
  $$
);