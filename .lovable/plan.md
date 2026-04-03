## CodeStudio.pro Platform Upgrade Plan

### Phase 1: Database Tables
- Create `success_stories` table for student submissions
- Create `blog_posts` table for blog infrastructure
- Add RLS policies for both

### Phase 2: Social Proof Overhaul (Step 1)
- Replace fake testimonials with "Student Activity Wall"
- Add live stats counters, company marquee, trust badges
- Build success story submission form modal
- Create `/success-stories` page

### Phase 3: Pricing Urgency (Step 2)
- Add countdown timer component (72hr recurring)
- Add money-back guarantee badges
- Update lifetime price display to ₹3,999 with strikethrough
- Add course curriculum accordion to `/premium-vault`

### Phase 4: Blog Infrastructure (Step 3)
- Create `/blog` listing page with category filters
- Create `/blog/[slug]` article page with TOC, FAQ, SEO
- Seed 5 blog articles into database
- Add "From Our Blog" section to homepage
- Add Blog to navigation

### Phase 5: SEO & Meta Tags (Step 9)
- Add Helmet/meta tags to all major pages
- Generate sitemap.xml

### Phase 6: Homepage & Nav Updates (Steps 7, 8)
- Add urgency CTA to hero
- Add AI-Powered badges to feature cards
- Update stats ticker
- Add Blog, Mock Interviews, Resume Review to nav

### Phase 7: Assessment Email Gate (Step 10)
- Add email capture after quiz completion

### Notes:
- Mock interviews, resume review, AI tutor, daily challenge pages ALREADY EXIST
- Edge functions ALREADY EXIST and use Lovable AI (no external key needed)
- Pricing config ALREADY EXISTS at src/config/pricing.ts
- OpenAI API key stored as backup secret
- Steps 4 & 5 from user's request are largely already implemented
