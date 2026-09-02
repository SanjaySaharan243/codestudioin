-- 1. api_usage_log: only the backend may write usage records
DROP POLICY IF EXISTS "Service role can insert usage logs" ON public.api_usage_log;
REVOKE INSERT, UPDATE, DELETE ON public.api_usage_log FROM authenticated, anon;
GRANT SELECT ON public.api_usage_log TO authenticated;
GRANT ALL ON public.api_usage_log TO service_role;

-- 2. daily_challenges: no client writes; solution/hint stay unreadable by clients
REVOKE INSERT, UPDATE, DELETE ON public.daily_challenges FROM authenticated, anon;
REVOKE SELECT (solution_code, hint) ON public.daily_challenges FROM authenticated, anon;
GRANT ALL ON public.daily_challenges TO service_role;

-- 3. Remove the SECURITY DEFINER RPC callable by any signed-in user
DROP FUNCTION IF EXISTS public.get_daily_challenge_solution(uuid);
