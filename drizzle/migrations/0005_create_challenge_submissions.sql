CREATE TABLE public.challenge_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_type text NOT NULL CHECK (challenge_type IN ('frontend','reel')),
  user_id uuid NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  fields jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','paid')),
  verified_views integer,
  payout_amount integer,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.challenge_submissions TO authenticated;
GRANT ALL ON public.challenge_submissions TO service_role;

ALTER TABLE public.challenge_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own submissions, owner reads all"
ON public.challenge_submissions FOR SELECT TO authenticated
USING (auth.uid() = user_id OR public.is_site_owner() OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Logged-in users insert their own submissions"
ON public.challenge_submissions FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE UNIQUE INDEX challenge_submissions_one_frontend_per_user
ON public.challenge_submissions (user_id) WHERE challenge_type = 'frontend';

CREATE UNIQUE INDEX challenge_submissions_unique_reel_link
ON public.challenge_submissions ((fields->>'reel_link')) WHERE challenge_type = 'reel';

CREATE OR REPLACE FUNCTION public.reel_pool_paid_total()
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(SUM(payout_amount), 0)::integer
  FROM public.challenge_submissions
  WHERE challenge_type = 'reel'
    AND status IN ('approved', 'paid')
    AND payout_amount IS NOT NULL
$$;

GRANT EXECUTE ON FUNCTION public.reel_pool_paid_total() TO anon, authenticated;