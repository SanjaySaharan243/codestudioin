-- ============ 1. Extend public.jobs ============
ALTER TABLE public.jobs
  ADD COLUMN IF NOT EXISTS slug text,
  ADD COLUMN IF NOT EXISTS company_slug text,
  ADD COLUMN IF NOT EXISTS company_logo_url text,
  ADD COLUMN IF NOT EXISTS company_website text,
  ADD COLUMN IF NOT EXISTS source_name text,
  ADD COLUMN IF NOT EXISTS source_url text,
  ADD COLUMN IF NOT EXISTS official_apply_url text,
  ADD COLUMN IF NOT EXISTS source_type text,
  ADD COLUMN IF NOT EXISTS responsibilities text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS required_skills text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS preferred_skills text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS employment_type text,
  ADD COLUMN IF NOT EXISTS work_mode text,
  ADD COLUMN IF NOT EXISTS location_city text,
  ADD COLUMN IF NOT EXISTS location_state text,
  ADD COLUMN IF NOT EXISTS location_country text DEFAULT 'India',
  ADD COLUMN IF NOT EXISTS is_remote boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS experience_min numeric,
  ADD COLUMN IF NOT EXISTS experience_max numeric,
  ADD COLUMN IF NOT EXISTS eligible_batches text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS education_requirements text,
  ADD COLUMN IF NOT EXISTS stipend_min numeric,
  ADD COLUMN IF NOT EXISTS stipend_max numeric,
  ADD COLUMN IF NOT EXISTS currency text DEFAULT 'INR',
  ADD COLUMN IF NOT EXISTS salary_period text,
  ADD COLUMN IF NOT EXISTS date_posted_original timestamptz,
  ADD COLUMN IF NOT EXISTS valid_through timestamptz,
  ADD COLUMN IF NOT EXISTS imported_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS last_verified_at timestamptz,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending_review',
  ADD COLUMN IF NOT EXISTS is_verified boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS duplicate_key text,
  ADD COLUMN IF NOT EXISTS canonical_job_id uuid,
  ADD COLUMN IF NOT EXISTS duplicate_score numeric,
  ADD COLUMN IF NOT EXISTS seo_title text,
  ADD COLUMN IF NOT EXISTS seo_description text,
  ADD COLUMN IF NOT EXISTS raw_payload jsonb,
  ADD COLUMN IF NOT EXISTS import_run_id uuid,
  ADD COLUMN IF NOT EXISTS reviewed_by text,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS published_at timestamptz;

ALTER TABLE public.jobs
  DROP CONSTRAINT IF EXISTS jobs_status_check,
  ADD CONSTRAINT jobs_status_check
  CHECK (status IN ('draft','pending_review','published','expired','rejected','archived'));

ALTER TABLE public.jobs
  DROP CONSTRAINT IF EXISTS jobs_canonical_fk,
  ADD CONSTRAINT jobs_canonical_fk
  FOREIGN KEY (canonical_job_id) REFERENCES public.jobs(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS jobs_status_idx ON public.jobs(status);
CREATE INDEX IF NOT EXISTS jobs_company_slug_idx ON public.jobs(company_slug);
CREATE INDEX IF NOT EXISTS jobs_slug_idx ON public.jobs(slug);
CREATE INDEX IF NOT EXISTS jobs_valid_through_idx ON public.jobs(valid_through);
CREATE UNIQUE INDEX IF NOT EXISTS jobs_duplicate_key_uidx ON public.jobs(duplicate_key) WHERE duplicate_key IS NOT NULL;

DROP TRIGGER IF EXISTS jobs_set_updated_at ON public.jobs;
CREATE TRIGGER jobs_set_updated_at BEFORE UPDATE ON public.jobs
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Public reads restricted to published listings; owner manages everything.
DROP POLICY IF EXISTS "Anyone can view jobs" ON public.jobs;
DROP POLICY IF EXISTS "Jobs are viewable by everyone" ON public.jobs;
DROP POLICY IF EXISTS "Public can read active jobs" ON public.jobs;
DROP POLICY IF EXISTS "public_read_published_jobs" ON public.jobs;
CREATE POLICY "public_read_published_jobs" ON public.jobs
FOR SELECT TO anon, authenticated
USING (status IN ('published','expired'));

DROP POLICY IF EXISTS "owner_read_all_jobs" ON public.jobs;
CREATE POLICY "owner_read_all_jobs" ON public.jobs
FOR SELECT TO authenticated USING (public.is_site_owner());

DROP POLICY IF EXISTS "owner_insert_jobs" ON public.jobs;
CREATE POLICY "owner_insert_jobs" ON public.jobs
FOR INSERT TO authenticated WITH CHECK (public.is_site_owner());

DROP POLICY IF EXISTS "owner_update_jobs" ON public.jobs;
CREATE POLICY "owner_update_jobs" ON public.jobs
FOR UPDATE TO authenticated USING (public.is_site_owner()) WITH CHECK (public.is_site_owner());

DROP POLICY IF EXISTS "owner_delete_jobs" ON public.jobs;
CREATE POLICY "owner_delete_jobs" ON public.jobs
FOR DELETE TO authenticated USING (public.is_site_owner());

GRANT SELECT ON public.jobs TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.jobs TO authenticated;
GRANT ALL ON public.jobs TO service_role;

-- ============ 2. job_sources ============
CREATE TABLE IF NOT EXISTS public.job_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  source_type text NOT NULL DEFAULT 'verified_listing',
  source_base_url text,
  trust_score integer NOT NULL DEFAULT 50,
  enabled boolean NOT NULL DEFAULT true,
  terms_reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.job_sources TO authenticated;
GRANT ALL ON public.job_sources TO service_role;
ALTER TABLE public.job_sources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner_manages_job_sources" ON public.job_sources
FOR ALL TO authenticated USING (public.is_site_owner()) WITH CHECK (public.is_site_owner());
DROP TRIGGER IF EXISTS job_sources_set_updated_at ON public.job_sources;
CREATE TRIGGER job_sources_set_updated_at BEFORE UPDATE ON public.job_sources
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============ 3. job_import_runs ============
CREATE TABLE IF NOT EXISTS public.job_import_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  apify_actor_id text,
  run_id text,
  source_name text,
  search_configuration jsonb NOT NULL DEFAULT '{}'::jsonb,
  trigger_type text NOT NULL DEFAULT 'scheduled',
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  records_received integer NOT NULL DEFAULT 0,
  records_created integer NOT NULL DEFAULT 0,
  records_updated integer NOT NULL DEFAULT 0,
  records_rejected integer NOT NULL DEFAULT 0,
  duplicates_found integer NOT NULL DEFAULT 0,
  error_log text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.job_import_runs TO authenticated;
GRANT ALL ON public.job_import_runs TO service_role;
ALTER TABLE public.job_import_runs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner_reads_import_runs" ON public.job_import_runs
FOR SELECT TO authenticated USING (public.is_site_owner());

-- ============ 4. saved_jobs ============
CREATE TABLE IF NOT EXISTS public.saved_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, job_id)
);
GRANT SELECT, INSERT, DELETE ON public.saved_jobs TO authenticated;
GRANT ALL ON public.saved_jobs TO service_role;
ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users_read_own_saved_jobs" ON public.saved_jobs
FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "users_insert_own_saved_jobs" ON public.saved_jobs
FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "users_delete_own_saved_jobs" ON public.saved_jobs
FOR DELETE TO authenticated USING (user_id = auth.uid());

-- ============ 5. job_alert_preferences ============
CREATE TABLE IF NOT EXISTS public.job_alert_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  email_enabled boolean NOT NULL DEFAULT false,
  telegram_enabled boolean NOT NULL DEFAULT false,
  consent_given_at timestamptz,
  role_categories text[] NOT NULL DEFAULT '{}',
  skills text[] NOT NULL DEFAULT '{}',
  locations text[] NOT NULL DEFAULT '{}',
  graduation_batches text[] NOT NULL DEFAULT '{}',
  job_types text[] NOT NULL DEFAULT '{}',
  remote_preference text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.job_alert_preferences TO authenticated;
GRANT ALL ON public.job_alert_preferences TO service_role;
ALTER TABLE public.job_alert_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users_manage_own_job_alerts" ON public.job_alert_preferences
FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
DROP TRIGGER IF EXISTS job_alert_prefs_set_updated_at ON public.job_alert_preferences;
CREATE TRIGGER job_alert_prefs_set_updated_at BEFORE UPDATE ON public.job_alert_preferences
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============ 6. job_reports ============
CREATE TABLE IF NOT EXISTS public.job_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  user_id uuid,
  report_type text NOT NULL,
  report_message text,
  status text NOT NULL DEFAULT 'open',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT job_reports_lengths CHECK (
    char_length(report_type) <= 60
    AND (report_message IS NULL OR char_length(report_message) <= 1000)
  )
);
GRANT INSERT ON public.job_reports TO anon;
GRANT SELECT, INSERT, UPDATE ON public.job_reports TO authenticated;
GRANT ALL ON public.job_reports TO service_role;
ALTER TABLE public.job_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone_reports_a_listing" ON public.job_reports
FOR INSERT TO anon, authenticated
WITH CHECK (user_id IS NULL OR user_id = auth.uid());
CREATE POLICY "owner_reads_job_reports" ON public.job_reports
FOR SELECT TO authenticated USING (public.is_site_owner());
CREATE POLICY "owner_updates_job_reports" ON public.job_reports
FOR UPDATE TO authenticated USING (public.is_site_owner()) WITH CHECK (public.is_site_owner());

-- Seed the default source list.
INSERT INTO public.job_sources (name, source_type, source_base_url, trust_score, enabled)
VALUES
  ('Official company careers', 'official_careers', NULL, 100, true),
  ('Apify - LinkedIn jobs', 'verified_listing', 'https://www.linkedin.com/jobs', 70, true),
  ('Apify - Indeed', 'verified_listing', 'https://in.indeed.com', 65, true),
  ('Trusted partner', 'trusted_partner', NULL, 85, true)
ON CONFLICT (name) DO NOTHING;