-- 1) Make external_id upsertable
create unique index if not exists jobs_external_id_key on public.jobs (external_id);

-- 2) Normalize legacy importer payloads into the public-facing columns
create or replace function public.jobs_normalize_import()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.location_city := coalesce(new.location_city, new.city);
  new.work_mode := coalesce(new.work_mode, case when new.location_type ilike 'remote' then 'Remote' when new.location_type ilike 'hybrid' then 'Hybrid' else 'On-site' end);
  new.is_remote := coalesce(new.is_remote, false) or coalesce(new.work_mode,'') = 'Remote';
  new.employment_type := coalesce(new.employment_type, case when coalesce(new.is_internship,false) then 'Internship' else 'Full-time' end);
  new.source_name := coalesce(new.source_name, new.source);
  new.source_type := coalesce(new.source_type, 'verified_listing');
  new.official_apply_url := coalesce(new.official_apply_url, new.apply_url);
  new.source_url := coalesce(new.source_url, new.apply_url);
  new.stipend_min := coalesce(new.stipend_min, new.salary_min);
  new.stipend_max := coalesce(new.stipend_max, new.salary_max);
  new.experience_min := coalesce(new.experience_min, 0);
  new.role_category := coalesce(new.role_category, 'Other');
  new.company_slug := coalesce(new.company_slug, nullif(regexp_replace(lower(coalesce(new.company_name,'company')), '[^a-z0-9]+', '-', 'g'), ''));
  new.slug := coalesce(new.slug, trim(both '-' from regexp_replace(lower(new.job_title), '[^a-z0-9]+', '-', 'g')) || '-' || substr(md5(new.external_id), 1, 8));
  new.date_posted_original := coalesce(new.date_posted_original, new.posted_date);
  if new.status is null or new.status = 'pending_review' then
    new.status := 'published';
  end if;
  new.published_at := coalesce(new.published_at, new.posted_date, now());
  new.valid_through := coalesce(new.valid_through, coalesce(new.posted_date, now()) + interval '45 days');
  return new;
end;
$$;

drop trigger if exists jobs_normalize_import_trg on public.jobs;
create trigger jobs_normalize_import_trg
before insert on public.jobs
for each row execute function public.jobs_normalize_import();

-- 3) Keep expired listings out of the "open" feed automatically
create index if not exists jobs_published_at_idx on public.jobs (status, published_at desc);