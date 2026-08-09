DROP INDEX IF EXISTS public.addon_subscriptions_payment_id_key;
CREATE UNIQUE INDEX addon_subscriptions_payment_id_key ON public.addon_subscriptions (payment_id);