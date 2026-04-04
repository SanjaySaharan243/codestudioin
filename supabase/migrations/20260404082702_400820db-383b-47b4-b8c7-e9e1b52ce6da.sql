
-- Create addon_subscriptions table for AI feature purchases
CREATE TABLE public.addon_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  addon_type text NOT NULL CHECK (addon_type IN ('mock_interview', 'resume_review', 'both')),
  payment_id text,
  razorpay_order_id text,
  amount integer NOT NULL,
  status text NOT NULL DEFAULT 'active',
  purchased_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz
);

ALTER TABLE public.addon_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own addon subscriptions"
  ON public.addon_subscriptions FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own addon subscriptions"
  ON public.addon_subscriptions FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE INDEX idx_addon_subs_user ON public.addon_subscriptions (user_id);
