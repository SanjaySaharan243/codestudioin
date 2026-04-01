
-- AI Interview Sessions
CREATE TABLE public.ai_interview_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  interview_type TEXT NOT NULL DEFAULT 'dsa',
  conversation JSONB NOT NULL DEFAULT '[]'::jsonb,
  feedback_report JSONB,
  overall_score INTEGER,
  status TEXT NOT NULL DEFAULT 'active',
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  ended_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_interview_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own ai sessions" ON public.ai_interview_sessions FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can insert own ai sessions" ON public.ai_interview_sessions FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own ai sessions" ON public.ai_interview_sessions FOR UPDATE TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can delete own ai sessions" ON public.ai_interview_sessions FOR DELETE TO authenticated USING (user_id = auth.uid());

-- Resume Reviews
CREATE TABLE public.resume_reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  tier TEXT NOT NULL DEFAULT 'ats_check',
  target_role TEXT NOT NULL DEFAULT 'sde',
  resume_text TEXT,
  analysis_result JSONB,
  status TEXT NOT NULL DEFAULT 'pending',
  expert_assigned_to TEXT,
  revised_resume_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.resume_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own resume reviews" ON public.resume_reviews FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can insert own resume reviews" ON public.resume_reviews FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own resume reviews" ON public.resume_reviews FOR UPDATE TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can delete own resume reviews" ON public.resume_reviews FOR DELETE TO authenticated USING (user_id = auth.uid());

-- AI Chat History
CREATE TABLE public.ai_chat_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  session_id TEXT NOT NULL DEFAULT gen_random_uuid()::text,
  messages JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_chat_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own chat history" ON public.ai_chat_history FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can insert own chat history" ON public.ai_chat_history FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own chat history" ON public.ai_chat_history FOR UPDATE TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can delete own chat history" ON public.ai_chat_history FOR DELETE TO authenticated USING (user_id = auth.uid());

-- Daily Challenges
CREATE TABLE public.daily_challenges (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  challenge_date DATE NOT NULL UNIQUE DEFAULT CURRENT_DATE,
  title TEXT NOT NULL,
  difficulty TEXT NOT NULL DEFAULT 'medium',
  topic TEXT NOT NULL DEFAULT 'arrays',
  problem_statement TEXT NOT NULL,
  examples JSONB NOT NULL DEFAULT '[]'::jsonb,
  constraints TEXT,
  solution_code TEXT,
  hint TEXT,
  solved_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.daily_challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone authenticated can view challenges" ON public.daily_challenges FOR SELECT TO authenticated USING (true);

-- Daily Challenge Submissions
CREATE TABLE public.daily_challenge_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  challenge_id UUID NOT NULL REFERENCES public.daily_challenges(id) ON DELETE CASCADE,
  code_submitted TEXT,
  time_taken_seconds INTEGER,
  solved_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.daily_challenge_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own submissions" ON public.daily_challenge_submissions FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can insert own submissions" ON public.daily_challenge_submissions FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own submissions" ON public.daily_challenge_submissions FOR DELETE TO authenticated USING (user_id = auth.uid());
