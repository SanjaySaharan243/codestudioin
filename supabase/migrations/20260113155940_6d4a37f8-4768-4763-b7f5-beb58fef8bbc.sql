-- Fix UUID error by changing user_id to firebase_uid (TEXT) for Firebase compatibility
-- Also add weekly_tasks table for Notion-like weekly planner

-- First, drop existing tables that use UUID for user_id and recreate with TEXT firebase_uid
DROP TABLE IF EXISTS public.routine_tasks CASCADE;
DROP TABLE IF EXISTS public.routine_templates CASCADE;
DROP TABLE IF EXISTS public.problem_progress CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- Recreate profiles table with firebase_uid as TEXT
CREATE TABLE public.profiles (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    firebase_uid TEXT NOT NULL UNIQUE,
    name TEXT,
    avatar_url TEXT,
    college_name TEXT,
    current_study TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create a function to get firebase_uid from auth (for RLS)
CREATE OR REPLACE FUNCTION public.get_firebase_uid()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    current_setting('request.jwt.claims', true)::json->>'sub',
    ''
  )
$$;

-- RLS policies for profiles
CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can insert their own profile"
ON public.profiles FOR INSERT
WITH CHECK (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
USING (firebase_uid = public.get_firebase_uid());

-- Recreate routine_templates with firebase_uid
CREATE TABLE public.routine_templates (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    firebase_uid TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.routine_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own routines"
ON public.routine_templates FOR SELECT
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can insert their own routines"
ON public.routine_templates FOR INSERT
WITH CHECK (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can update their own routines"
ON public.routine_templates FOR UPDATE
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can delete their own routines"
ON public.routine_templates FOR DELETE
USING (firebase_uid = public.get_firebase_uid());

-- Recreate routine_tasks with firebase_uid
CREATE TABLE public.routine_tasks (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    routine_id UUID NOT NULL REFERENCES public.routine_templates(id) ON DELETE CASCADE,
    firebase_uid TEXT NOT NULL,
    title TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMP WITH TIME ZONE,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.routine_tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own tasks"
ON public.routine_tasks FOR SELECT
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can insert their own tasks"
ON public.routine_tasks FOR INSERT
WITH CHECK (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can update their own tasks"
ON public.routine_tasks FOR UPDATE
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can delete their own tasks"
ON public.routine_tasks FOR DELETE
USING (firebase_uid = public.get_firebase_uid());

-- Recreate problem_progress with firebase_uid
CREATE TABLE public.problem_progress (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    firebase_uid TEXT NOT NULL,
    problem_name TEXT NOT NULL,
    problem_category TEXT,
    difficulty TEXT,
    solved_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.problem_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own progress"
ON public.problem_progress FOR SELECT
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can insert their own progress"
ON public.problem_progress FOR INSERT
WITH CHECK (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can delete their own progress"
ON public.problem_progress FOR DELETE
USING (firebase_uid = public.get_firebase_uid());

-- Create weekly_tasks table for Notion-like weekly planner
CREATE TABLE public.weekly_tasks (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    firebase_uid TEXT NOT NULL,
    title TEXT NOT NULL,
    day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0=Sunday, 6=Saturday
    week_start_date DATE NOT NULL, -- Store the start of the week to track which week this belongs to
    is_completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMP WITH TIME ZONE,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.weekly_tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own weekly tasks"
ON public.weekly_tasks FOR SELECT
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can insert their own weekly tasks"
ON public.weekly_tasks FOR INSERT
WITH CHECK (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can update their own weekly tasks"
ON public.weekly_tasks FOR UPDATE
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can delete their own weekly tasks"
ON public.weekly_tasks FOR DELETE
USING (firebase_uid = public.get_firebase_uid());

-- Create problem_notes table for storing notes on DSA problems
CREATE TABLE public.problem_notes (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    firebase_uid TEXT NOT NULL,
    problem_name TEXT NOT NULL,
    problem_category TEXT,
    note TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(firebase_uid, problem_name, problem_category)
);

ALTER TABLE public.problem_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own notes"
ON public.problem_notes FOR SELECT
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can insert their own notes"
ON public.problem_notes FOR INSERT
WITH CHECK (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can update their own notes"
ON public.problem_notes FOR UPDATE
USING (firebase_uid = public.get_firebase_uid());

CREATE POLICY "Users can delete their own notes"
ON public.problem_notes FOR DELETE
USING (firebase_uid = public.get_firebase_uid());

-- Create updated_at trigger for all tables that need it
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_routine_templates_updated_at
BEFORE UPDATE ON public.routine_templates
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_problem_notes_updated_at
BEFORE UPDATE ON public.problem_notes
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();