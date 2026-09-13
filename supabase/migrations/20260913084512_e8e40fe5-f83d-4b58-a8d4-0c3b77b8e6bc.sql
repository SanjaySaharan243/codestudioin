UPDATE public.jobs
SET external_id = COALESCE(NULLIF(external_id, ''), NULLIF(job_id, ''), id::text)
WHERE external_id IS NULL OR external_id = '';

WITH ranked AS (
  SELECT id, row_number() OVER (PARTITION BY external_id ORDER BY created_at ASC, id ASC) AS position
  FROM public.jobs
)
UPDATE public.jobs AS jobs
SET external_id = jobs.external_id || '_duplicate_' || jobs.id::text
FROM ranked
WHERE jobs.id = ranked.id AND ranked.position > 1;

CREATE UNIQUE INDEX IF NOT EXISTS jobs_external_id_unique_idx ON public.jobs (external_id);