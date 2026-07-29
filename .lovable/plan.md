## What I found already in place

- GA4 tag (G-K16Q7N40L8) is loaded in `index.html`, but no custom events are sent anywhere — that's why conversions read 0.
- `react-helmet-async` is installed and the provider is mounted, but only 4-5 pages use `<Helmet>`. Every other route inherits the homepage head.
- `public/sitemap.xml` is a hand-maintained static file; `robots.txt` exists and already disallows `/admin` and `/dashboard`.
- Navbar already links to `/premium-vault` (desktop + mobile) — I'll verify visibility/prominence rather than re-add.
- About Us, Contact, Privacy, Terms, Refund, Shipping, Disclaimer pages all exist — they need word-count/content depth review, not creation.
- Payment stack: Razorpay order → `verify-razorpay-payment` → `subscriptions`/`addon_subscriptions`; `razorpay-webhook` reconciles. Entitlements are centralised in `AuthContext`.

---

## Section 0 — Payment entitlement audit + webhook logging (first)

1. Audit plan_id consistency end-to-end: checkout notes (`src/lib/razorpay.ts`) → `verify-razorpay-payment` → `razorpay-webhook` → `AuthContext` plan sets → UI gates. Fix any ID that doesn't round-trip as `starter` / `pro-lifetime` / `elite-lifetime`.
2. New `webhook_events` table (event id, type, payment id, plan, user, amount, signature-valid, outcome, error, raw payload) written by both the webhook and the verify function, with admin-only read access.
3. Structured logging in both functions at every branch (signature check, plan classification, upsert result).
4. Admin dashboard section on `/admin`: recent webhook events with status badges, plan, amount, resolved user, error text, plus a per-user entitlement lookup showing which flags evaluate true.
5. Realtime refresh: subscribe to the user's `subscriptions` row so the Premium Vault unlocks the instant the webhook lands, with no reload.

**Flag:** I cannot complete a real Razorpay payment myself (it needs a real card and your fresh account). I'll instead (a) verify the flow with a simulated signed webhook against a test user, and (b) give you a checklist + the admin dashboard so your own ₹1 or real test purchase is verifiable in one screen.

## Section 1 — GA4 event tracking

`src/lib/analytics.ts` with a typed `track()` helper that always attaches `user_id` (auth uid) or a persisted `anonymous_id`, and de-dupes per action. Wire: `sign_up`, `login`, `view_premium_vault`, `begin_checkout`, `purchase` (value + `currency: "INR"` + transaction_id = payment id), `view_item` (DSA sheet / roadmap / company page, with item id + category).

## Section 2 — Technical SEO

- Reusable `<Seo>` component (title, description, canonical, OG, Twitter, optional JSON-LD) applied to every route, using your example titles for the named routes and unique keyword-targeted copy elsewhere.
- Remove the sitewide canonical from `index.html`; keep sitewide OG as crawler fallback.
- Audit and fix H1s (exactly one per page, intent-matched).
- Replace the static sitemap with `scripts/generate-sitemap.ts` run on predev/prebuild, enumerating static routes + all sheets, roadmaps, companies, syllabi, blog slugs. Update robots.txt to disallow `/auth`, `/dashboard`, `/admin`, and other logged-in-only routes.
- JSON-LD: Organization + WebSite on home; Course / EducationalOccupationalProgram on syllabus and course pages; FAQPage where real Q&A exists; BreadcrumbList on detail pages.
- Alt text pass on all images; `loading="lazy"` + `decoding="async"` below the fold; `fetchpriority="high"` on the LCP hero; route-level code splitting for heavy pages to cut unused JS.

**Honest limitation:** this is a client-rendered Vite SPA, so per-page tags are read by Google but *not* by social-preview crawlers (LinkedIn/Slack/Facebook), which only see static `index.html`. Accurate per-page social previews would need SSR — the app can get that by migrating to TanStack Start ([what the upgrade gives you](https://lovable.dev/blog/building-apps-using-tanstack-start)); happy to do it separately, nothing here is broken without it.

## Section 3 — Premium Vault visibility

Make the nav "Premium" item visually prominent (badge/accent) on desktop and mobile; add a reusable inline upsell card on `/dsa-practice`, `/dsa-sheets`, `/roadmaps`, company pages, syllabus pages and core-CS pages, with contextual anchor text into `/premium-vault`.

## Section 4 — Retention hooks

- Streak counter + progress bar on the dashboard, derived from existing `problem_progress` / `daily_challenge_submissions` (current streak, longest streak, weekly goal).
- Welcome email on signup plus placeholder templates and triggers for day-3 / day-7 nudges. **Flag:** this needs email infrastructure and a verified sending domain — I'll set that up when we reach Section 4 (it opens a short domain-setup step for you).

## Section 5 — AdSense readiness

Expand the existing company pages to 500+ words of genuine content, add a footer link audit so all policy pages appear on every page, run a word-count pass across thin routes, and do a mobile responsiveness check (screenshots at 390px) for `/dsa-sheets`, `/roadmaps`, `/companies` and other flagged routes.

---

## Decisions I need from you

1. **Pricing** — keep Starter ₹499 / Pro Lifetime ₹999 / Elite Lifetime ₹1,999 and the ₹299 AI add-ons as-is? (Assumed yes.)
2. **Purchase test** — do you want me to add a temporary ₹1 test plan so you can run a real end-to-end purchase safely, or will you test with a real ₹499 payment?
3. **Emails** — which from-address/domain should welcome emails come from (e.g. `no-reply@codestudio.pro`)?
4. **Testimonials/company logos** — any copy you want me to avoid inventing for the content-depth pass?

Confirm (or correct) these and I'll start with Section 0 + Section 1 and report back before touching SEO.
