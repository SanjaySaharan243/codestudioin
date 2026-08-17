# CodeStudio → Personalized Placement OS (Additive Plan)

Everything below is **additive**. No existing page, route, course, table, policy, price, or component is removed or reworded. New experiences live on new routes and new tables, and every new surface degrades gracefully (feature flag + fallback) if its table or service is missing.

## What already exists and will be reused

- Routes: `/dashboard`, `/assessment`, `/skill-quiz`, `/dsa-practice`, `/dsa-sheets`, `/roadmaps`, `/tracks/*`, `/mock-interviews`, `/resume-review`, `/resume-interview-kit`, `/ats-resumes`, `/company-problems`, `/company-prep/:slug`, `/leetcode-premium-company-wise-sheet/*`, `/premium-vault`, `/weekly-planner`, `/projects`, `/resources`, `/core-cs`, `/blog`, `/announcements`.
- Components/design: `PageHero`, `Navbar` (More panel), `Footer`, `Seo`/`RouteSeo`, `ProtectedRoute`, shadcn UI set, `PremiumCourseCard`, `VaultCourseCardWithProgress`, `RecommendedNext`, `AIStudioUI`, `AIToolPaywall`.
- Logic: `AuthContext` (entitlements: course / AI tools / prep kit, owner + complimentary emails), `useCourseProgress`, `src/lib/validation.ts`, `src/lib/razorpay.ts`, `src/data/seoMeta.ts`.
- Tables reused as-is: `profiles`, `problems`, `tasks`, `routines`, `weekly_tasks`, `assessment_results`, `user_problem_progress`, `problem_progress`, `problem_notes`, `roadmap_progress`, `ai_interview_sessions`, `resume_reviews`, `jobs`, `job_clicks`, `subscriptions`, `addon_subscriptions`, `user_roles`.

## Already covered by the site (won't be rebuilt)

Assessment engine + results storage, DSA sheets/problem data, company prep pages, AI mock interview + report, AI resume review, ATS checker, premium gating, weekly planner, jobs data + click tracking, community links, courses and progress rings.

---

## Phase 1 — Personalized dashboard + onboarding (build first, after approval)

- New route `/dashboard/overview` (new focused experience). `/dashboard` stays byte-compatible; it gains one non-destructive banner card linking to the new overview.
- New table `student_profiles` (goals + onboarding): graduation year, target role, target companies (text[]), skill level, weekly hours, timeline, preferred language, onboarding_completed, plus timestamps. RLS scoped to `auth.uid()`, GRANTs for `authenticated` + `service_role`.
- Onboarding: lightweight 3-step dialog, skippable, editable later at `/dashboard/goals`. Existing users are never forced through it.
- Overview cards, all computed from **existing** tables (no invented numbers, and any card with no data shows an explanatory empty state): overall / DSA / Core CS / aptitude progress, resume readiness (from `resume_reviews`), mock performance (`ai_interview_sessions`), streak + weekly goal (`problem_progress`, `tasks`), today's tasks, revision due (Phase 6, hidden until then), saved problems, recent lessons (`roadmap_progress`, course progress), upcoming assessments, job summary (`job_clicks` / Phase 11).
- Prominent "Continue today's preparation" primary action.
- New files: `src/pages/DashboardOverview.tsx`, `src/pages/StudentGoals.tsx`, `src/components/student/OnboardingDialog.tsx`, `src/components/student/StatCard.tsx`, `src/hooks/useStudentProfile.ts`, `src/lib/studentMetrics.ts`.
- Modified: `src/App.tsx` (2 new routes), `src/pages/Dashboard.tsx` (additive banner), `src/components/Navbar.tsx` (More panel link), `src/data/seoMeta.ts` (2 entries).

## Phase 2 — Adaptive diagnostics + generated roadmap
New diagnostic types (DSA, Core CS, SQL, aptitude, coding, company) layered on the existing quiz player; results write to `assessment_attempts` (new) while continuing to write `assessment_results` for compatibility. Report screen with topic scores, accuracy, timing, weak/strong areas, mistake classes, recommendations. Roadmap generator → `roadmap_items` (new), editable by the student.

## Phase 3 — Daily study plan
`daily_tasks` (new) + planner at `/plan/today`: complete / skip / reschedule / add personal task / change difficulty / change available time, weekly completion %. Regenerates on missed tasks, timeline or target-company change. Nothing auto-completes.

## Phase 4 — DSA practice enhancements
Additive filter bar and status model (`problem_attempts` new: not started → attempted → solved with hint → solved independently → needs revision → mastered) plus optional per-problem drawer: progressive hints, brute-force/optimized approach, complexity, dry run, edge cases, mistakes, similar/prerequisite problems, notes, confidence, timer, reflection. Solutions stay hidden until explicitly requested. Existing problem lists and links untouched.

## Phase 5 — Pattern tracks
`/patterns` + `/patterns/:slug` for the 21 listed patterns. Pattern → existing problem mapping in `src/data/problemPatterns.ts` (references only, zero duplication) with progress tracking and a revision quiz.

## Phase 6 — Spaced repetition
`revision_items` + `revision_history` (new). Confidence ratings drive 1/3/7/14/30-day intervals; revise now, reschedule, master, reset, history. Revision modes: re-solve, explain, pick pattern, state complexity, find bug, fill missing code, concept question. Historical rows are never rewritten.

## Phase 7 — SQL + Core CS interactive labs
Browser-only SQL editor (sql.js / WASM, no server judge) with fixed sample datasets, schema viewer, results grid, join/aggregation/window practice, query history, timed sets. Core CS simulators (CPU scheduling, page replacement, deadlock, disk scheduling, B-tree, transactions, normalization, TCP handshake, DNS, HTTP, OOP) as deterministic client-side visualizers. Existing `/core-cs` content untouched.

## Phase 8 — Contests + leaderboards
`contests`, `contest_submissions` (new). Timer, submission history, score/accuracy/completion, improvement analytics. Leaderboards (global, college, friends, weekly improvement, consistency) blend consistency + improvement, not raw solve count, with opt-in visibility controls.

## Phase 9 — Interview prep depth
Extra modes and a 12-point rubric on top of the existing AI interview function, richer post-mock report, and a project defense simulator (title, description, stack, architecture, DB, APIs, GitHub, resume bullets → generated questions). Uses existing Lovable AI gateway; existing reports keep rendering.

## Phase 10 — Peer mocks
`peer_mock_sessions` (new). Matching by topic/difficulty/company/language/level/time, interviewer + candidate roles, shared text + code room via Realtime, timer, feedback form, reliability score, report/block, history. Text/code first; video only if infrastructure is added later.

## Phase 11 — Job + application tracker
Career section reusing `jobs`. New `saved_jobs`, `job_applications`, `job_reminders`. Filters, expiry handling, report listing, 7 application statuses, reminders. Every listing is labelled by source (imported / admin / demo). No invented listings.

## Phase 12 — Resume, LinkedIn, GitHub
Resume builder + `resume_versions` (new), job-specific versions, PDF export (DOCX/LaTeX only if a supported path exists), bullet/quantification/grammar/link/consistency/ATS checks, LinkedIn + GitHub review checklists, JD gap analysis. Never suggests claiming a skill the student lacks. Existing templates and `/ats-resumes` content preserved.

## Phase 13 — Project learning paths
8 tracks over the existing project catalogue, each project gaining prerequisites, objectives, milestones, checklists, schema, API spec, wireframe, Git workflow, testing + deployment checklists, README template, resume bullets, interview questions, extensions. Optional GitHub submission → `project_submissions`.

## Phase 14 — Community + study groups
`community_posts`, `community_comments`, `study_groups`, `study_group_members` with moderation, spam limits, anonymous posting, accepted answers, tags, search, bookmarks, votes. Telegram/Discord links stay exactly as they are.

## Phase 15 — College placement mode
Optional institutional mode: college/TPO dashboards, batch and department analytics, custom assessments and banks, placement calendar, eligibility checker, bulk enrolment, exports. Roles extend `user_roles` additively (`mentor`, `college_admin`) — student experience unchanged.

## Phase 16 — Mobile, a11y, study habits
Responsive + keyboard + screen-reader passes on all new surfaces, continue-where-you-left-off, offline revision notes (local cache), focus/Pomodoro timer, calendar export, reminders, daily reflection, notification preferences.

---

## Technical notes

- Migrations are additive only: `CREATE TABLE`/`ADD COLUMN IF NOT EXISTS`, then GRANTs, then RLS enable, then owner-scoped policies, plus indexes on `user_id` and common filter columns. No drops, no policy rewrites on existing tables.
- Every new table read goes through a hook that treats a missing table or permission error as "feature unavailable" and hides the surface, so the live site never breaks mid-rollout.
- Requires my setup before use, and each has a fallback: SQL lab needs a WASM SQL engine dependency (fallback: static query walkthroughs); peer mocks need Realtime (fallback: async feedback); reminders need email/cron (fallback: in-app only); contests need a scheduled job (fallback: admin-created contests).
- No service-role keys or private documents reach the client. Resumes and analytics stay owner-scoped.

## Risks and how backward compatibility is verified

- Risk: dashboard metric queries slow the page → all new queries are parallel, limited, and non-blocking with skeletons.
- Risk: onboarding annoying existing users → skippable, one-time, never gates content.
- Verification each phase: `tsgo` typecheck + build, then a Playwright pass over `/`, `/dashboard`, `/assessment`, `/dsa-practice`, `/premium-vault`, a premium course route, `/mock-interviews`, `/resume-review`, `/company-prep/tcs`, and a company sheet — checking they render identically and premium gating still holds, on desktop and mobile viewports.

## Scope of Phase 1 approval

Approving this plan starts **Phase 1 only** (one additive migration for `student_profiles`, the new overview + goals routes, onboarding dialog, and the dashboard banner). Later phases wait for separate go-aheads.
