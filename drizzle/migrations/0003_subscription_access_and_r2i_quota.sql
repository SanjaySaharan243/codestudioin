CREATE OR REPLACE FUNCTION public.has_feature_access(_feature text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT auth.uid() IS NOT NULL AND (
 lower(coalesce(auth.jwt()->>'email','')) IN ('sanjaysaharan243@gmail.com','shauryasinha096@gmail.com')
 OR EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=auth.uid() AND role IN ('admin','premium'))
 OR EXISTS(SELECT 1 FROM public.subscriptions s WHERE s.firebase_uid=auth.uid()::text AND s.status='active' AND (s.expires_at IS NULL OR s.expires_at>now()) AND (
  (coalesce(s.plan_id,s.plan)='annual-999' AND _feature IN ('courses','techdepth','r2i'))
  OR (coalesce(s.plan_id,s.plan)='lifetime-2999' AND _feature IN ('courses','techdepth','r2i','mock-interview','resume-review','interview-prep-kit'))
  OR (coalesce(s.plan_id,s.plan) NOT IN ('annual-999','lifetime-2999') AND (
   (_feature IN ('courses','techdepth','r2i') AND (s.amount>=499 OR coalesce(s.plan_id,s.plan) IN ('starter','monthly','yearly','lifetime','pro-lifetime','elite-lifetime','both')))
   OR (_feature IN ('mock-interview','resume-review') AND (s.amount>=999 OR coalesce(s.plan_id,s.plan) IN ('pro-lifetime','elite-lifetime','yearly','lifetime','both')))
   OR (_feature='interview-prep-kit' AND (s.amount>=1999 OR coalesce(s.plan_id,s.plan)='elite-lifetime'))
  ))
 ))
 OR EXISTS(SELECT 1 FROM public.addon_subscriptions a WHERE (a.user_id=auth.uid() OR a.firebase_uid=auth.uid()::text) AND a.status='active' AND (a.expires_at IS NULL OR a.expires_at>now()) AND (
  (a.addon_type='ai-r2i-monthly' AND _feature='r2i')
  OR (replace(a.addon_type,'_','-') LIKE '%mock-interview%' AND _feature='mock-interview')
  OR (replace(a.addon_type,'_','-') LIKE '%resume-review%' AND _feature='resume-review')
  OR (replace(a.addon_type,'_','-') SIMILAR TO '%(interview-prep-kit|interview-kit)%' AND _feature='interview-prep-kit')
  OR (a.addon_type IN ('both','ai_suite') AND _feature IN ('mock-interview','resume-review'))
 ))
 );
$$;
REVOKE ALL ON FUNCTION public.has_feature_access(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_feature_access(text) TO authenticated;
CREATE TABLE public.r2i_preparations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL,
 resume_hash text NOT NULL, free_use boolean NOT NULL DEFAULT true,
 project_requests integer NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.r2i_preparations TO authenticated;
GRANT ALL ON public.r2i_preparations TO service_role;
ALTER TABLE public.r2i_preparations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own preparation usage" ON public.r2i_preparations FOR SELECT TO authenticated USING (auth.uid()=user_id);
CREATE OR REPLACE FUNCTION public.reserve_r2i_preparation(_resume_hash text, _run_id uuid DEFAULT NULL)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid := auth.uid(); new_id uuid; unlimited boolean;
BEGIN
 IF uid IS NULL THEN RAISE EXCEPTION 'Sign in to use R2I AI'; END IF;
 IF length(_resume_hash)<>64 THEN RAISE EXCEPTION 'Invalid resume fingerprint'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(uid::text,0));
 IF _run_id IS NOT NULL THEN
  UPDATE public.r2i_preparations SET project_requests=project_requests+1
  WHERE id=_run_id AND user_id=uid AND resume_hash=_resume_hash AND created_at>now()-interval '2 hours' AND project_requests<20
  RETURNING id INTO new_id;
  IF new_id IS NULL THEN RAISE EXCEPTION 'Preparation expired or project limit reached. Start a new preparation.'; END IF;
  RETURN new_id;
 END IF;
 unlimited := public.has_feature_access('r2i');
 IF NOT unlimited AND (SELECT count(*) FROM public.r2i_preparations WHERE user_id=uid AND free_use)>=3 THEN
  RAISE EXCEPTION 'Your three free R2I chats are used. Choose yearly, lifetime, or R2I monthly access.';
 END IF;
 INSERT INTO public.r2i_preparations(user_id,resume_hash,free_use) VALUES(uid,_resume_hash,NOT unlimited) RETURNING id INTO new_id;
 RETURN new_id;
END;
$$;
REVOKE ALL ON FUNCTION public.reserve_r2i_preparation(text,uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.reserve_r2i_preparation(text,uuid) TO authenticated;
COMMENT ON TABLE public.r2i_preparations IS 'Usage only, never stores resumes; three lifetime free preparations, with bounded same-resume project follow-ups.';