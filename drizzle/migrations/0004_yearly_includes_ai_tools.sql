CREATE OR REPLACE FUNCTION public.has_feature_access(_feature text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
 SELECT auth.uid() IS NOT NULL AND (
 lower(coalesce(auth.jwt()->>'email','')) IN ('sanjaysaharan243@gmail.com','shauryasinha096@gmail.com')
 OR EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=auth.uid() AND role IN ('admin','premium'))
 OR EXISTS(SELECT 1 FROM public.subscriptions s WHERE s.firebase_uid=auth.uid()::text AND s.status='active' AND (s.expires_at IS NULL OR s.expires_at>now()) AND (
  (coalesce(s.plan_id,s.plan) IN ('annual-999','lifetime-2999') AND _feature IN ('courses','techdepth','r2i','mock-interview','resume-review','interview-prep-kit'))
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
$function$;