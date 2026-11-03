GRANT EXECUTE ON FUNCTION public.is_site_owner() TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;