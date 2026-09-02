CREATE OR REPLACE FUNCTION public.force_pending_success_story()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF auth.role() IS DISTINCT FROM 'service_role' AND NOT public.has_role(auth.uid(), 'admin') THEN
    NEW.status := 'pending';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS force_pending_success_story_ins ON public.success_stories;
CREATE TRIGGER force_pending_success_story_ins
BEFORE INSERT ON public.success_stories
FOR EACH ROW EXECUTE FUNCTION public.force_pending_success_story();

DROP TRIGGER IF EXISTS force_pending_success_story_upd ON public.success_stories;
CREATE TRIGGER force_pending_success_story_upd
BEFORE UPDATE ON public.success_stories
FOR EACH ROW EXECUTE FUNCTION public.force_pending_success_story();