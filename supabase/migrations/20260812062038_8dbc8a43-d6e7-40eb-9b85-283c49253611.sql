CREATE OR REPLACE FUNCTION public.success_stories_guard()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.role() = 'service_role' OR public.has_role(auth.uid(), 'admin') THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.status := 'pending';
  ELSIF TG_OP = 'UPDATE' THEN
    NEW.status := OLD.status;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS success_stories_guard_trg ON public.success_stories;
CREATE TRIGGER success_stories_guard_trg
BEFORE INSERT OR UPDATE ON public.success_stories
FOR EACH ROW EXECUTE FUNCTION public.success_stories_guard();