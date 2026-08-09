CREATE OR REPLACE FUNCTION public.resume_reviews_guard_tier()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF current_setting('request.jwt.claim.role', true) = 'service_role' OR auth.uid() IS NULL THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    IF NEW.tier IS NULL OR NEW.tier NOT IN ('ats_check', 'full') THEN
      NEW.tier := 'ats_check';
    END IF;
    IF NEW.status IS NULL THEN
      NEW.status := 'pending';
    END IF;
    RETURN NEW;
  END IF;

  NEW.tier := OLD.tier;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS resume_reviews_guard_tier ON public.resume_reviews;
DROP TRIGGER IF EXISTS resume_reviews_guard_tier_ins ON public.resume_reviews;
DROP TRIGGER IF EXISTS resume_reviews_guard_tier_upd ON public.resume_reviews;
DROP TRIGGER IF EXISTS resume_reviews_guard_tier_trg ON public.resume_reviews;

CREATE TRIGGER resume_reviews_guard_tier_ins
BEFORE INSERT ON public.resume_reviews
FOR EACH ROW EXECUTE FUNCTION public.resume_reviews_guard_tier();

CREATE TRIGGER resume_reviews_guard_tier_upd
BEFORE UPDATE ON public.resume_reviews
FOR EACH ROW EXECUTE FUNCTION public.resume_reviews_guard_tier();

CREATE OR REPLACE FUNCTION public.profiles_guard_role()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF current_setting('request.jwt.claim.role', true) = 'service_role' OR auth.uid() IS NULL THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.role := 'free';
    RETURN NEW;
  END IF;

  NEW.role := OLD.role;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_guard_role ON public.profiles;
DROP TRIGGER IF EXISTS profiles_guard_role_ins ON public.profiles;
DROP TRIGGER IF EXISTS profiles_guard_role_upd ON public.profiles;
DROP TRIGGER IF EXISTS profiles_guard_role_trg ON public.profiles;
DROP TRIGGER IF EXISTS prevent_role_self_update_trigger ON public.profiles;

CREATE TRIGGER profiles_guard_role_ins
BEFORE INSERT ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.profiles_guard_role();

CREATE TRIGGER profiles_guard_role_upd
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.profiles_guard_role();