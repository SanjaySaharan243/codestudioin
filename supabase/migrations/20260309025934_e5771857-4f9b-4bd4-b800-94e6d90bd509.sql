-- 1. Fix get_firebase_uid() to return NULL instead of empty string
CREATE OR REPLACE FUNCTION public.get_firebase_uid()
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT auth.uid()::text
$function$;

-- 2. Create trigger to prevent users from changing their own role
CREATE OR REPLACE FUNCTION public.prevent_role_self_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF current_setting('request.jwt.claim.role', true) != 'service_role' THEN
      NEW.role := OLD.role;
    END IF;
  END IF;
  RETURN NEW;
END;
$function$;

CREATE TRIGGER prevent_role_self_update_trigger
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_role_self_update();

-- 3. Drop ALL existing RESTRICTIVE policies and recreate as PERMISSIVE for authenticated only

-- profiles
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile by user_id" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile by user_id" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile by user_id" ON public.profiles;

CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT TO authenticated USING (firebase_uid = auth.uid()::text OR user_id = auth.uid());
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT TO authenticated WITH CHECK (firebase_uid = auth.uid()::text OR user_id = auth.uid());
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE TO authenticated USING (firebase_uid = auth.uid()::text OR user_id = auth.uid()) WITH CHECK (firebase_uid = auth.uid()::text OR user_id = auth.uid());

-- problem_progress
DROP POLICY IF EXISTS "Users can view their own progress" ON public.problem_progress;
DROP POLICY IF EXISTS "Users can insert their own progress" ON public.problem_progress;
DROP POLICY IF EXISTS "Users can delete their own progress" ON public.problem_progress;

CREATE POLICY "Users can view own progress" ON public.problem_progress FOR SELECT TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can insert own progress" ON public.problem_progress FOR INSERT TO authenticated WITH CHECK (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can delete own progress" ON public.problem_progress FOR DELETE TO authenticated USING (firebase_uid = auth.uid()::text);

-- problem_notes
DROP POLICY IF EXISTS "Users can view their own notes" ON public.problem_notes;
DROP POLICY IF EXISTS "Users can insert their own notes" ON public.problem_notes;
DROP POLICY IF EXISTS "Users can update their own notes" ON public.problem_notes;
DROP POLICY IF EXISTS "Users can delete their own notes" ON public.problem_notes;

CREATE POLICY "Users can view own notes" ON public.problem_notes FOR SELECT TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can insert own notes" ON public.problem_notes FOR INSERT TO authenticated WITH CHECK (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can update own notes" ON public.problem_notes FOR UPDATE TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can delete own notes" ON public.problem_notes FOR DELETE TO authenticated USING (firebase_uid = auth.uid()::text);

-- routine_templates
DROP POLICY IF EXISTS "Users can view their own routines" ON public.routine_templates;
DROP POLICY IF EXISTS "Users can insert their own routines" ON public.routine_templates;
DROP POLICY IF EXISTS "Users can update their own routines" ON public.routine_templates;
DROP POLICY IF EXISTS "Users can delete their own routines" ON public.routine_templates;

CREATE POLICY "Users can view own routines" ON public.routine_templates FOR SELECT TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can insert own routines" ON public.routine_templates FOR INSERT TO authenticated WITH CHECK (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can update own routines" ON public.routine_templates FOR UPDATE TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can delete own routines" ON public.routine_templates FOR DELETE TO authenticated USING (firebase_uid = auth.uid()::text);

-- routine_tasks
DROP POLICY IF EXISTS "Users can view their own tasks" ON public.routine_tasks;
DROP POLICY IF EXISTS "Users can insert their own tasks" ON public.routine_tasks;
DROP POLICY IF EXISTS "Users can update their own tasks" ON public.routine_tasks;
DROP POLICY IF EXISTS "Users can delete their own tasks" ON public.routine_tasks;

CREATE POLICY "Users can view own routine tasks" ON public.routine_tasks FOR SELECT TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can insert own routine tasks" ON public.routine_tasks FOR INSERT TO authenticated WITH CHECK (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can update own routine tasks" ON public.routine_tasks FOR UPDATE TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can delete own routine tasks" ON public.routine_tasks FOR DELETE TO authenticated USING (firebase_uid = auth.uid()::text);

-- weekly_tasks
DROP POLICY IF EXISTS "Users can view their own weekly tasks" ON public.weekly_tasks;
DROP POLICY IF EXISTS "Users can insert their own weekly tasks" ON public.weekly_tasks;
DROP POLICY IF EXISTS "Users can update their own weekly tasks" ON public.weekly_tasks;
DROP POLICY IF EXISTS "Users can delete their own weekly tasks" ON public.weekly_tasks;

CREATE POLICY "Users can view own weekly tasks" ON public.weekly_tasks FOR SELECT TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can insert own weekly tasks" ON public.weekly_tasks FOR INSERT TO authenticated WITH CHECK (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can update own weekly tasks" ON public.weekly_tasks FOR UPDATE TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can delete own weekly tasks" ON public.weekly_tasks FOR DELETE TO authenticated USING (firebase_uid = auth.uid()::text);

-- interview_history
DROP POLICY IF EXISTS "Users can view their own interview history" ON public.interview_history;
DROP POLICY IF EXISTS "Users can create their own interview history" ON public.interview_history;
DROP POLICY IF EXISTS "Users can update their own interview history" ON public.interview_history;
DROP POLICY IF EXISTS "Users can delete their own interview history" ON public.interview_history;

CREATE POLICY "Users can view own interviews" ON public.interview_history FOR SELECT TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can insert own interviews" ON public.interview_history FOR INSERT TO authenticated WITH CHECK (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can update own interviews" ON public.interview_history FOR UPDATE TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can delete own interviews" ON public.interview_history FOR DELETE TO authenticated USING (firebase_uid = auth.uid()::text);

-- subscriptions
DROP POLICY IF EXISTS "Users can view their own subscriptions" ON public.subscriptions;
DROP POLICY IF EXISTS "Users can insert their own subscriptions" ON public.subscriptions;

CREATE POLICY "Users can view own subscriptions" ON public.subscriptions FOR SELECT TO authenticated USING (firebase_uid = auth.uid()::text);
CREATE POLICY "Users can insert own subscriptions" ON public.subscriptions FOR INSERT TO authenticated WITH CHECK (firebase_uid = auth.uid()::text);

-- problems (uses user_id uuid)
DROP POLICY IF EXISTS "Users can view own problems" ON public.problems;
DROP POLICY IF EXISTS "Users can insert own problems" ON public.problems;
DROP POLICY IF EXISTS "Users can update own problems" ON public.problems;
DROP POLICY IF EXISTS "Users can delete own problems" ON public.problems;

CREATE POLICY "Users can view own problems" ON public.problems FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can insert own problems" ON public.problems FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own problems" ON public.problems FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own problems" ON public.problems FOR DELETE TO authenticated USING (user_id = auth.uid());

-- tasks (uses user_id uuid)
DROP POLICY IF EXISTS "Users can view own tasks" ON public.tasks;
DROP POLICY IF EXISTS "Users can insert own tasks" ON public.tasks;
DROP POLICY IF EXISTS "Users can update own tasks" ON public.tasks;
DROP POLICY IF EXISTS "Users can delete own tasks" ON public.tasks;

CREATE POLICY "Users can view own tasks" ON public.tasks FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can insert own tasks" ON public.tasks FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own tasks" ON public.tasks FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own tasks" ON public.tasks FOR DELETE TO authenticated USING (user_id = auth.uid());

-- routines (uses user_id uuid)
DROP POLICY IF EXISTS "Users can view own routines" ON public.routines;
DROP POLICY IF EXISTS "Users can insert own routines" ON public.routines;
DROP POLICY IF EXISTS "Users can update own routines" ON public.routines;
DROP POLICY IF EXISTS "Users can delete own routines" ON public.routines;

CREATE POLICY "Users can view own routines" ON public.routines FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can insert own routines" ON public.routines FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own routines" ON public.routines FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own routines" ON public.routines FOR DELETE TO authenticated USING (user_id = auth.uid());