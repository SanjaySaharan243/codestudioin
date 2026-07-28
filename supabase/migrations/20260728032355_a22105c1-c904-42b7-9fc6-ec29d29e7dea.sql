
-- 1) Profiles: block client-side role changes via trigger on both INSERT and UPDATE.
CREATE OR REPLACE FUNCTION public.profiles_guard_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  is_service boolean := coalesce(current_setting('request.jwt.claim.role', true) = 'service_role', false);
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NOT is_service THEN
      NEW.role := 'free';
    END IF;
    RETURN NEW;
  END IF;

  IF TG_OP = 'UPDATE' THEN
    IF NEW.role IS DISTINCT FROM OLD.role AND NOT is_service THEN
      NEW.role := OLD.role;
    END IF;
    RETURN NEW;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_guard_role_ins ON public.profiles;
DROP TRIGGER IF EXISTS profiles_guard_role_upd ON public.profiles;
DROP TRIGGER IF EXISTS prevent_role_self_update ON public.profiles;

CREATE TRIGGER profiles_guard_role_ins
BEFORE INSERT ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.profiles_guard_role();

CREATE TRIGGER profiles_guard_role_upd
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.profiles_guard_role();


-- 2) Resume reviews: block client-side tier escalation. Only service role may
--    assign paid tiers. Any client insert/update is forced to 'basic'.
CREATE OR REPLACE FUNCTION public.resume_reviews_guard_tier()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  is_service boolean := coalesce(current_setting('request.jwt.claim.role', true) = 'service_role', false);
BEGIN
  IF is_service THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.tier := 'basic';
    RETURN NEW;
  END IF;

  IF TG_OP = 'UPDATE' THEN
    IF NEW.tier IS DISTINCT FROM OLD.tier THEN
      NEW.tier := OLD.tier;
    END IF;
    RETURN NEW;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS resume_reviews_guard_tier_ins ON public.resume_reviews;
DROP TRIGGER IF EXISTS resume_reviews_guard_tier_upd ON public.resume_reviews;

CREATE TRIGGER resume_reviews_guard_tier_ins
BEFORE INSERT ON public.resume_reviews
FOR EACH ROW EXECUTE FUNCTION public.resume_reviews_guard_tier();

CREATE TRIGGER resume_reviews_guard_tier_upd
BEFORE UPDATE ON public.resume_reviews
FOR EACH ROW EXECUTE FUNCTION public.resume_reviews_guard_tier();
