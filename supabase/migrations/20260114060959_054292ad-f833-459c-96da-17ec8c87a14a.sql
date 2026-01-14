-- Drop existing RESTRICTIVE policies and recreate as PERMISSIVE

-- problem_progress policies
DROP POLICY IF EXISTS "Users can view their own progress" ON public.problem_progress;
DROP POLICY IF EXISTS "Users can insert their own progress" ON public.problem_progress;
DROP POLICY IF EXISTS "Users can delete their own progress" ON public.problem_progress;

CREATE POLICY "Users can view their own progress" 
ON public.problem_progress 
FOR SELECT 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can insert their own progress" 
ON public.problem_progress 
FOR INSERT 
TO anon, authenticated
WITH CHECK (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can delete their own progress" 
ON public.problem_progress 
FOR DELETE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

-- problem_notes policies
DROP POLICY IF EXISTS "Users can view their own notes" ON public.problem_notes;
DROP POLICY IF EXISTS "Users can insert their own notes" ON public.problem_notes;
DROP POLICY IF EXISTS "Users can update their own notes" ON public.problem_notes;
DROP POLICY IF EXISTS "Users can delete their own notes" ON public.problem_notes;

CREATE POLICY "Users can view their own notes" 
ON public.problem_notes 
FOR SELECT 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can insert their own notes" 
ON public.problem_notes 
FOR INSERT 
TO anon, authenticated
WITH CHECK (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can update their own notes" 
ON public.problem_notes 
FOR UPDATE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can delete their own notes" 
ON public.problem_notes 
FOR DELETE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

-- profiles policies
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;

CREATE POLICY "Users can view their own profile" 
ON public.profiles 
FOR SELECT 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
TO anon, authenticated
WITH CHECK (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

-- routine_templates policies
DROP POLICY IF EXISTS "Users can view their own routines" ON public.routine_templates;
DROP POLICY IF EXISTS "Users can insert their own routines" ON public.routine_templates;
DROP POLICY IF EXISTS "Users can update their own routines" ON public.routine_templates;
DROP POLICY IF EXISTS "Users can delete their own routines" ON public.routine_templates;

CREATE POLICY "Users can view their own routines" 
ON public.routine_templates 
FOR SELECT 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can insert their own routines" 
ON public.routine_templates 
FOR INSERT 
TO anon, authenticated
WITH CHECK (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can update their own routines" 
ON public.routine_templates 
FOR UPDATE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can delete their own routines" 
ON public.routine_templates 
FOR DELETE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

-- routine_tasks policies
DROP POLICY IF EXISTS "Users can view their own tasks" ON public.routine_tasks;
DROP POLICY IF EXISTS "Users can insert their own tasks" ON public.routine_tasks;
DROP POLICY IF EXISTS "Users can update their own tasks" ON public.routine_tasks;
DROP POLICY IF EXISTS "Users can delete their own tasks" ON public.routine_tasks;

CREATE POLICY "Users can view their own tasks" 
ON public.routine_tasks 
FOR SELECT 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can insert their own tasks" 
ON public.routine_tasks 
FOR INSERT 
TO anon, authenticated
WITH CHECK (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can update their own tasks" 
ON public.routine_tasks 
FOR UPDATE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can delete their own tasks" 
ON public.routine_tasks 
FOR DELETE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

-- weekly_tasks policies
DROP POLICY IF EXISTS "Users can view their own weekly tasks" ON public.weekly_tasks;
DROP POLICY IF EXISTS "Users can insert their own weekly tasks" ON public.weekly_tasks;
DROP POLICY IF EXISTS "Users can update their own weekly tasks" ON public.weekly_tasks;
DROP POLICY IF EXISTS "Users can delete their own weekly tasks" ON public.weekly_tasks;

CREATE POLICY "Users can view their own weekly tasks" 
ON public.weekly_tasks 
FOR SELECT 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can insert their own weekly tasks" 
ON public.weekly_tasks 
FOR INSERT 
TO anon, authenticated
WITH CHECK (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can update their own weekly tasks" 
ON public.weekly_tasks 
FOR UPDATE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());

CREATE POLICY "Users can delete their own weekly tasks" 
ON public.weekly_tasks 
FOR DELETE 
TO anon, authenticated
USING (firebase_uid = get_firebase_uid());