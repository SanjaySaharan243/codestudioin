INSERT INTO public.job_sources (name, source_type, source_base_url, trust_score, enabled)
VALUES ('Arbeitnow', 'verified_listing', 'https://www.arbeitnow.com', 70, true)
ON CONFLICT (name) DO UPDATE SET
  source_type = EXCLUDED.source_type,
  source_base_url = EXCLUDED.source_base_url,
  trust_score = EXCLUDED.trust_score,
  enabled = true,
  updated_at = now();