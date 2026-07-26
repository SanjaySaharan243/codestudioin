-- 1. GRANTs (missing — root cause of "premium doesn't unlock")
GRANT SELECT ON public.subscriptions TO authenticated;
GRANT ALL ON public.subscriptions TO service_role;

-- 2. Unique constraint for upsert on payment_id
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'subscriptions_payment_id_key') THEN
    -- Clean duplicates first (keep latest)
    DELETE FROM public.subscriptions a USING public.subscriptions b
      WHERE a.payment_id = b.payment_id AND a.payment_id IS NOT NULL AND a.created_at < b.created_at;
    ALTER TABLE public.subscriptions ADD CONSTRAINT subscriptions_payment_id_key UNIQUE (payment_id);
  END IF;
END $$;

-- 3. Fast lookup index
CREATE INDEX IF NOT EXISTS idx_subscriptions_uid_status ON public.subscriptions(firebase_uid, status);

-- 4. Tighten RLS: remove client insert (payments must go through edge function w/ service role)
DROP POLICY IF EXISTS "Users can insert own subscriptions" ON public.subscriptions;

-- 5. Security-definer helper for premium checks (bypasses RLS quirks, single source of truth)
CREATE OR REPLACE FUNCTION public.has_active_subscription(_uid text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.subscriptions
    WHERE firebase_uid = _uid
      AND status = 'active'
      AND plan IN ('pro-lifetime','yearly','both','elite-lifetime','starter','lifetime','monthly')
  );
$$;

GRANT EXECUTE ON FUNCTION public.has_active_subscription(text) TO authenticated, anon;