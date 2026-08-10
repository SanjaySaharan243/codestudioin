DROP POLICY "Site owner can view all roles" ON public.user_roles;
CREATE POLICY "Site owner can view all roles"
ON public.user_roles FOR SELECT TO authenticated
USING (lower(coalesce(current_setting('request.jwt.claims', true)::json->>'email','')) = 'sanjaysaharan243@gmail.com');

DROP POLICY "Site owner can moderate experiences" ON public.interview_experiences;
CREATE POLICY "Site owner can moderate experiences"
ON public.interview_experiences FOR ALL TO authenticated
USING (lower(coalesce(current_setting('request.jwt.claims', true)::json->>'email','')) = 'sanjaysaharan243@gmail.com')
WITH CHECK (lower(coalesce(current_setting('request.jwt.claims', true)::json->>'email','')) = 'sanjaysaharan243@gmail.com');

DROP POLICY "Only site owner can view webhook events" ON public.webhook_events;
CREATE POLICY "Only site owner can view webhook events"
ON public.webhook_events FOR SELECT TO authenticated
USING (lower(coalesce(current_setting('request.jwt.claims', true)::json->>'email','')) = 'sanjaysaharan243@gmail.com');

REVOKE ALL ON FUNCTION public.is_site_owner() FROM PUBLIC, anon, authenticated;