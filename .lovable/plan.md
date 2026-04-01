
## Phase 1 — Centralized Pricing Config + Price Updates
- Create `/src/config/pricing.ts` with all prices
- Update Homepage, Premium page, and all components to import from it
- Update bundle prices to new values

## Phase 2 — Database Tables
- Create `ai_interview_sessions`, `resume_reviews`, `ai_chat_history`, `daily_challenges`, `daily_challenge_submissions` tables with RLS

## Phase 3 — AI Mock Interview Page
- Create `/mock-interviews` page with AI vs Human cards
- Build `/mock-interviews/ai-session` with Monaco editor + AI chat
- Post-session feedback report display
- Uses existing `ai-interview` edge function (already built)

## Phase 4 — AI Resume Review Page  
- Build `/resume-review` with 3 tiers (all ₹499)
- Tier 1: AI ATS instant check with visual scorecard
- Tier 2: AI Expert with line-by-line feedback
- Uses existing `ai-resume-review` edge function

## Phase 5 — AI Tutor (Floating Chat)
- Create `ai-tutor` edge function
- Add floating "Ask AI" button for premium users
- Right-side chat drawer with code highlighting

## Phase 6 — Daily Challenge
- Create `ai-hint` edge function
- Build `/daily-challenge` page with Monaco editor
- Dashboard widget with streak tracking

## Phase 7 — Admin Panel
- AI Sessions, Resume Reviews Queue, Daily Challenges, API Usage tabs

**Note:** The project already has working `ai-interview` and `ai-resume-review` edge functions using Lovable AI (no OpenAI key needed). We'll continue using Lovable AI instead of requiring a separate OpenAI API key.
