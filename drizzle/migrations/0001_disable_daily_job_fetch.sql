DO $$
DECLARE
  scheduled_job RECORD;
BEGIN
  FOR scheduled_job IN
    SELECT jobid
    FROM cron.job
    WHERE jobname = 'fetch-real-jobs-daily-2am-ist'
  LOOP
    PERFORM cron.unschedule(scheduled_job.jobid);
  END LOOP;
END
$$;