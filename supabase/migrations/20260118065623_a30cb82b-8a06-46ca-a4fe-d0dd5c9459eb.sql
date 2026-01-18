-- Create storage bucket for resume files
INSERT INTO storage.buckets (id, name, public)
VALUES ('resumes', 'resumes', false);

-- Create RLS policies for resumes bucket
CREATE POLICY "Users can upload their own resumes"
ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'resumes' 
  AND (storage.foldername(name))[1] = (SELECT get_firebase_uid())
);

CREATE POLICY "Users can view their own resumes"
ON storage.objects
FOR SELECT
USING (
  bucket_id = 'resumes' 
  AND (storage.foldername(name))[1] = (SELECT get_firebase_uid())
);

CREATE POLICY "Users can delete their own resumes"
ON storage.objects
FOR DELETE
USING (
  bucket_id = 'resumes' 
  AND (storage.foldername(name))[1] = (SELECT get_firebase_uid())
);

-- Create interview history table
CREATE TABLE public.interview_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  firebase_uid TEXT NOT NULL,
  role TEXT NOT NULL,
  resume_text TEXT,
  messages JSONB NOT NULL DEFAULT '[]'::jsonb,
  score INTEGER,
  feedback TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.interview_history ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for interview_history
CREATE POLICY "Users can view their own interview history"
ON public.interview_history
FOR SELECT
USING (firebase_uid = (SELECT get_firebase_uid()));

CREATE POLICY "Users can create their own interview history"
ON public.interview_history
FOR INSERT
WITH CHECK (firebase_uid = (SELECT get_firebase_uid()));

CREATE POLICY "Users can update their own interview history"
ON public.interview_history
FOR UPDATE
USING (firebase_uid = (SELECT get_firebase_uid()));

CREATE POLICY "Users can delete their own interview history"
ON public.interview_history
FOR DELETE
USING (firebase_uid = (SELECT get_firebase_uid()));

-- Create trigger for updated_at
CREATE TRIGGER update_interview_history_updated_at
BEFORE UPDATE ON public.interview_history
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();