CREATE OR REPLACE FUNCTION public.get_city_job_counts()
RETURNS TABLE(city text, count bigint)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT jobs.city, COUNT(*)::bigint
  FROM public.jobs
  WHERE jobs.is_active = true
    AND jobs.city IS NOT NULL
  GROUP BY jobs.city
  ORDER BY COUNT(*) DESC;
$$;

GRANT EXECUTE ON FUNCTION public.get_city_job_counts() TO anon, authenticated, service_role;