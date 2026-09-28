CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  profile_name text;
  profile_college text;
  profile_branch text;
  profile_year text;
  profile_current_study text;
BEGIN
  profile_name := NULLIF(BTRIM(COALESCE(NEW.raw_user_meta_data ->> 'name', NEW.raw_user_meta_data ->> 'full_name', '')), '');
  profile_college := NULLIF(BTRIM(COALESCE(NEW.raw_user_meta_data ->> 'college_name', '')), '');
  profile_branch := NULLIF(BTRIM(COALESCE(NEW.raw_user_meta_data ->> 'branch', '')), '');
  profile_year := NULLIF(BTRIM(COALESCE(NEW.raw_user_meta_data ->> 'year', '')), '');
  profile_current_study := NULLIF(BTRIM(COALESCE(NEW.raw_user_meta_data ->> 'current_study', '')), '');

  INSERT INTO public.profiles (
    user_id,
    firebase_uid,
    name,
    email,
    college_name,
    branch,
    year,
    current_study
  ) VALUES (
    NEW.id,
    NEW.id::text,
    profile_name,
    NEW.email,
    profile_college,
    profile_branch,
    profile_year,
    profile_current_study
  )
  ON CONFLICT (firebase_uid) DO UPDATE SET
    user_id = EXCLUDED.user_id,
    name = COALESCE(EXCLUDED.name, public.profiles.name),
    email = COALESCE(EXCLUDED.email, public.profiles.email),
    college_name = COALESCE(EXCLUDED.college_name, public.profiles.college_name),
    branch = COALESCE(EXCLUDED.branch, public.profiles.branch),
    year = COALESCE(EXCLUDED.year, public.profiles.year),
    current_study = COALESCE(EXCLUDED.current_study, public.profiles.current_study),
    updated_at = now();

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.handle_new_user_profile() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created_create_profile ON auth.users;
CREATE TRIGGER on_auth_user_created_create_profile
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user_profile();