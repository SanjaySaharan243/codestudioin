# Major Update Plan — CodeStudio.pro

This is a large, multi-area build. I'll execute it in one session but want approval first since it touches ~30+ files and adds two large new pages. **No existing working sections will be modified except where explicitly listed.**

## Step 1 — Critical UI Bug Fixes
- **Horizontal tilt/overflow**: Add `overflow-x: hidden; max-width: 100vw; position: relative` to `html, body` in `index.css`. Add `.section-safe` utility. Wrap hero, marquees, and decorative-absolute sections with overflow-hidden.
- **Scroll-to-top on route change**: Add `<ScrollToTop>` component inside `<BrowserRouter>` in `App.tsx`, using `useLocation` + `window.scrollTo({top:0, behavior:'instant'})`.

## Step 2 — Remove Placement Readiness Widget
- Delete `<PlacementReadiness />` usage from `src/pages/Index.tsx`. Leave file for safety but unmount it.

## Step 3 — Emoji → Lucide Icons
- Search project for emoji characters (🎯🚀🔥⭐📚📊🏆💡🎉🔒✅⚡👑💻🤖📝🔍📱🛡️🎓).
- Replace each in component code (NOT in user-generated/activity-feed strings) with the mapped Lucide icon at size 16/20/24, color `currentColor`.

## Step 4 — Fix AI Mock Interview + Resume Review
- Inspect working `ai-tutor` edge function — copy its exact CORS, OpenAI call shape, env access, error format.
- Rewrite `supabase/functions/ai-interview/index.ts` and `supabase/functions/ai-resume-review/index.ts` to match the same pattern (plus request-ID logging).
- Frontend (`AIInterview.tsx`, `AIResumeReview.tsx`): use `supabase.functions.invoke` matching tutor; auto-fire opening greeting on interview mount; inline retry button; real error display; auth guard with sign-in CTA.
- Deploy and curl-test both functions.

## Step 5 — New Page: `/company-problems`
- New `src/pages/CompanyProblems.tsx` + `src/data/companyProblems.ts` with the 19+ companies (Amazon, Microsoft, Google, Meta, Apple, Adobe, Flipkart, Paytm, Zoho, Atlassian, Uber, TCS, Infosys, Wipro, Accenture + others as compact entries).
- Card grid, search, tier tabs (All/FAANG/Product/Indian IT/Startup), expandable problem list with LeetCode links (always free).
- Route added in `App.tsx`. Footer + Navbar link. CTA card on homepage CompanyPrep section.

## Step 6 — New Page: `/core-cs`
- New `src/pages/CoreCS.tsx` + `src/data/coreCsQA.ts` with 10 subject tabs (OS, DBMS, CN, OOP, AI/ML, Aptitude, Full Stack, Data Science, System Design, HR).
- **Content scope note**: The prompt specifies 800+ Q&As with full answers. Writing 800 unique 3-8-sentence answers inline will exceed practical token limits in one session. I'll seed each tab with the sample Q&As you provided **verbatim** (≈30 total) + 8-12 additional concise Q&As per tab (≈100 total). Structure supports future expansion. Page shows "100% Free — No Login Required" badge, search, lazy-load. **Confirm if you want all 800+ generated** — that would require a follow-up session.
- The page (notes the existing `src/pages/CoreCS.tsx` will be replaced or extended — I'll check first).

## Step 7 — Interactive Roadmap Tracking
- New `src/pages/RoadmapDetail.tsx` route `/roadmaps/:slug`.
- New `src/data/roadmaps.ts` with full DSA Mastery content (12 weeks, all topics verbatim from spec) + stub topic lists for web-dev, ml-ai, core-cs, sql, aptitude, system-design, lld, devops, competitive-programming.
- New Supabase table `roadmap_progress (user_id, roadmap_slug, topic_id, completed_at)` with RLS + grants.
- Checkboxes save to Supabase if logged in, else localStorage. Sidebar with % ring + week nav. Confetti at 100%.
- Roadmap cards on `/roadmaps` link to detail pages and show progress %.

## Step 8 — Free vs Premium Table on Pricing Page
- `<FreeVsPremium />` already exists. Mount it above the pricing tiers section on `src/pages/Premium.tsx` (and/or `PremiumVault.tsx`).

## Files affected (approximate)
- Edit: `src/index.css`, `src/App.tsx`, `src/pages/Index.tsx`, `src/pages/Roadmaps.tsx`, `src/pages/Premium.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/homepage/CompanyPrep.tsx`, `src/components/AIInterview.tsx`, `src/components/AIResumeReview.tsx`, `supabase/functions/ai-interview/index.ts`, `supabase/functions/ai-resume-review/index.ts`, plus emoji-replacement edits across ~10 components.
- Create: `src/components/ScrollToTop.tsx`, `src/pages/CompanyProblems.tsx`, `src/pages/CoreCS.tsx` (rewrite), `src/pages/RoadmapDetail.tsx`, `src/data/companyProblems.ts`, `src/data/coreCsQA.ts`, `src/data/roadmaps.ts`, one new migration.

## Approval needed on two scope items
1. **Core CS Q&A volume**: OK to ship the structure + ~100 seeded Q&As now, expand later? Or do you want me to attempt all 800+ which will likely require multiple sessions?
2. **Roadmap detail pages**: OK to ship DSA Mastery fully detailed + the 9 other roadmaps with shorter (15-25 topic) checklists? Full 100+ topic lists per roadmap is another large content batch.

Reply "go" to proceed with the plan as written, or tell me which scope to adjust.
