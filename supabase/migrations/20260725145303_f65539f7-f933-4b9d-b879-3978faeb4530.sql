GRANT SELECT, INSERT, UPDATE, DELETE ON public.resume_reviews TO authenticated;
GRANT ALL ON public.resume_reviews TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.ai_interview_sessions TO authenticated;
GRANT ALL ON public.ai_interview_sessions TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.ai_chat_history TO authenticated;
GRANT ALL ON public.ai_chat_history TO service_role;