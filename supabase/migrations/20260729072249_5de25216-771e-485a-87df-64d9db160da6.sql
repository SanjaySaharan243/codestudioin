CREATE OR REPLACE FUNCTION public.is_site_owner()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT lower(coalesce(current_setting('request.jwt.claims', true)::json->>'email','')) IN ('sanjaysaharan243@gmail.com')
$$;

CREATE TABLE public.webhook_events (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  source text NOT NULL DEFAULT 'razorpay-webhook',
  event_type text,
  razorpay_event_id text,
  payment_id text,
  order_id text,
  plan_id text,
  kind text,
  firebase_uid text,
  email text,
  amount integer,
  signature_valid boolean,
  outcome text NOT NULL DEFAULT 'received',
  error_message text,
  raw_payload jsonb,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE INDEX idx_webhook_events_created_at ON public.webhook_events (created_at DESC);
CREATE INDEX idx_webhook_events_payment_id ON public.webhook_events (payment_id);

GRANT SELECT ON public.webhook_events TO authenticated;
GRANT ALL ON public.webhook_events TO service_role;

ALTER TABLE public.webhook_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Only site owner can view webhook events"
ON public.webhook_events
FOR SELECT
TO authenticated
USING (public.is_site_owner());