This is a very large build (13 steps + AI tool fixes). I'll execute in one session, but want to confirm scope and trade-offs before spending the build cycles.

## What I'll build

### Global visual system (Step 1)
- `.glass-card`, `.reveal-3d`, `.tilt-card`, `.mesh-1/2/3`, `floatUp`, `countUp` utilities in `src/index.css`
- Global `useReveal3D` + `useTiltCards` hooks mounted in `App.tsx` (IntersectionObserver + mousemove)
- Apply classes to Navbar, FeaturesGrid cards, pricing cards, activity feed, blog cards
- Respects `prefers-reduced-motion`

### New homepage sections (Steps 2–10, 12)
Created as new components under `src/components/homepage/`:
1. `HowItWorks.tsx` — 4 step cards with animated dashed connectors
2. `PlacementRoadmap.tsx` — 3 track cards (3mo / 6mo / 1yr) linking to `/assessment?track=...`
3. `CompanyPrep.tsx` — 9-company grid with difficulty bars
4. `CSSubjects.tsx` — 4 subject cards with sample question + lock teaser
5. `FreeVsPremium.tsx` — comparison table inserted above pricing showcase
6. `FounderSection.tsx` — Sanjay Saharan story + LinkedIn/email CTAs
7. `PlacementReadiness.tsx` — logged-in personalised card; logged-out teaser
8. `ProblemOfTheWeek.tsx` — featured weekly problem card (static data for now — admin table deferred)
9. `Newsletter.tsx` — email capture → `newsletter_subscribers` table (new)
10. Blog section enhancements: category filter, featured article, share buttons, view count, author avatar — edits `BlogPreview.tsx`

### Hero enhancements (Step 11)
- Mesh blobs + floating topic pills behind hero content
- `PlacementCountdownBanner.tsx` above navbar (dismissible, localStorage)
- Social proof microcopy under CTAs
- Animated count-up on hero stats
- Active nav-item underline indicator

### AI tool reliability fixes
- `AIInterview.tsx` / `AIResumeReview.tsx`:
  - **Auth guard**: if no session, render "Sign in to continue" with link to `/auth` instead of letting request fail
  - **Real error messages**: parse Edge Function JSON error body and surface it (instead of generic "Failed to…")
  - **Retry button** on failure that re-runs the last action
  - **Request IDs**: generate client-side UUID, send in `X-Request-Id` header, show in error UI
- Edge functions (`ai-interview`, `ai-resume-review`, `parse-resume`):
  - Read `X-Request-Id`, log it on every step with `console.log({ requestId, step, ... })`
  - Return `{ error, requestId, details }` JSON with proper status codes
  - Verify `GEMINI_API_KEY` present, return 503 with clear message if missing
- New `AIHealthCheck` util: on AI tool page mount, pings each function with `{ ping: true }` and the user's session; only enables UI after 200. Shows inline diagnostic on failure.

### Database changes
- New `newsletter_subscribers` table (email unique, subscribed_at, source) with public insert + owner-only select RLS

## Trade-offs / things I'm NOT doing without your OK

1. **Admin panel for Problem of the Week** — out of scope; using static weekly data, table deferred.
2. **Company landing pages (`/company/{slug}`)** — links route to `/premium-vault` as you specified.
3. **Real share buttons** — using `navigator.share` with web-intent fallbacks (no SDKs).
4. **Placement readiness formula** — pulling `problems_solved` from `problem_progress` table, quiz score from `assessment_results`, modules_visited from localStorage (no new tracking table).
5. **Tilt + reveal animations on EVERY card across the site** — I'll apply globally on homepage + obvious card components, but won't audit every page's individual cards. Other pages will inherit the global CSS but only get effects where classes are added. Tell me if you want a full audit.
6. **Active nav underline** — using `NavLink` active state, not a route-change animation library.

## Risk
This adds ~12 new components, modifies ~8 existing files, and adds 1 migration. Build time will be long. If something breaks visually I'll fix iteratively after — please flag specific sections rather than reverting the whole batch.

Approve and I'll execute everything in one pass.