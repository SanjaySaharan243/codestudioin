
-- Update get_firebase_uid to use Supabase auth.uid() instead of Firebase JWT
CREATE OR REPLACE FUNCTION public.get_firebase_uid()
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $$
  SELECT COALESCE(auth.uid()::text, '')
$$;
