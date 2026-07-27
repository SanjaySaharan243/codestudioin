
-- 1. subscriptions: expires_at for Starter plan
ALTER TABLE public.subscriptions
  ADD COLUMN IF NOT EXISTS expires_at timestamptz;

-- 2. addon_subscriptions: firebase_uid column + backfill
ALTER TABLE public.addon_subscriptions
  ADD COLUMN IF NOT EXISTS firebase_uid text;

UPDATE public.addon_subscriptions
  SET firebase_uid = user_id::text
  WHERE firebase_uid IS NULL AND user_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_addon_subs_firebase_uid_status
  ON public.addon_subscriptions (firebase_uid, status);

-- 3. broaden addon_type check to include new granular types
ALTER TABLE public.addon_subscriptions
  DROP CONSTRAINT IF EXISTS addon_subscriptions_addon_type_check;
ALTER TABLE public.addon_subscriptions
  ADD CONSTRAINT addon_subscriptions_addon_type_check
  CHECK (addon_type IN (
    'ai-mock-interview',
    'ai-resume-review',
    'ai-interview-prep-kit',
    'mock_interview',
    'resume_review',
    'both',
    'ai_suite'
  ));

-- 4. unique payment_id (allow multiple NULLs from legacy rows)
CREATE UNIQUE INDEX IF NOT EXISTS addon_subscriptions_payment_id_key
  ON public.addon_subscriptions (payment_id)
  WHERE payment_id IS NOT NULL;

-- 5. Drop client-side INSERT policy; only backend (service_role) may insert.
DROP POLICY IF EXISTS "Users can insert own addon subscriptions" ON public.addon_subscriptions;

-- 6. Replace SELECT policy to accept either firebase_uid (new) or user_id (legacy)
DROP POLICY IF EXISTS "Users can view own addon subscriptions" ON public.addon_subscriptions;
CREATE POLICY "Users can view own addon subscriptions"
  ON public.addon_subscriptions
  FOR SELECT
  TO authenticated
  USING (
    firebase_uid = (auth.uid())::text
    OR user_id = auth.uid()
  );

-- 7. Grants (safe to re-run)
GRANT SELECT ON public.addon_subscriptions TO authenticated;
GRANT ALL ON public.addon_subscriptions TO service_role;
GRANT SELECT ON public.subscriptions TO authenticated;
GRANT ALL ON public.subscriptions TO service_role;
