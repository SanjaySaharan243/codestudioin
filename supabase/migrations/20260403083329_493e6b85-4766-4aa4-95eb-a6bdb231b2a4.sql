
-- Success stories table
CREATE TABLE public.success_stories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  name text NOT NULL,
  college_name text NOT NULL,
  company_name text NOT NULL,
  job_role text NOT NULL,
  package_lpa text,
  linkedin_url text NOT NULL,
  story text NOT NULL,
  photo_url text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.success_stories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view approved stories" ON public.success_stories
  FOR SELECT USING (status = 'approved');

CREATE POLICY "Authenticated users can submit stories" ON public.success_stories
  FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own stories" ON public.success_stories
  FOR SELECT TO authenticated USING (user_id = auth.uid());

-- Blog posts table
CREATE TABLE public.blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  meta_description text,
  category text,
  target_keyword text,
  content text NOT NULL,
  author text DEFAULT 'CodeStudio Team',
  published_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  is_published boolean DEFAULT false,
  read_time_minutes integer,
  view_count integer DEFAULT 0,
  featured_image_url text
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published posts" ON public.blog_posts
  FOR SELECT USING (is_published = true);
