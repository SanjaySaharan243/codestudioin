CREATE TABLE public.interview_ai_access_state (user_id uuid PRIMARY KEY, blocked_status integer NOT NULL, message text NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, INSERT, UPDATE, DELETE ON public.interview_ai_access_state TO authenticated;
GRANT ALL ON public.interview_ai_access_state TO service_role;
ALTER TABLE public.interview_ai_access_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own AI access state" ON public.interview_ai_access_state FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Service manages AI access state" ON public.interview_ai_access_state FOR ALL TO service_role USING (true) WITH CHECK (true);