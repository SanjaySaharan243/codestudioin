# Architecture rules

- Keep all visual colors, radii, shadows, glass, and motion in semantic tokens and shared classes in `src/styles.css` so every route stays theme-consistent.
- Preserve the `midnight` and `arctic` theme IDs because existing browser preferences depend on them.
- Use glass only for navigation, menus, dialogs, and sticky controls; content cards use solid semantic surfaces to avoid nested blur.
- Create profile rows from an `auth.users` database trigger using signup metadata, because email confirmation can leave the browser unauthenticated immediately after signup.
- Keep external job aggregation disabled and do not expose a jobs section; automated fetching was retired to prevent unnecessary credit usage.
- Keep decorative homepage 3D scenes client-gated and procedurally rendered with shared semantic color tokens, so SSR remains stable and both themes stay aligned.
- Extract resumes with browser-only structural PDF/DOCX parsers, never raw binary strings, so author metadata cannot become candidate identity.
- Run mock interviews through an authenticated streaming TanStack endpoint with server-owned prompts and a wall-clock duration policy, so scoring uses the complete transcript.
- Use a browser-speech interview controller with echo-safe turn taking and explicit typed-answer fallback, and the authenticated direct-provider streaming interview endpoint for questions and full-transcript scoring; this avoids metered Live sessions while preserving access checks, cancellation and the wall-clock duration.
- Keep live camera media local and assemble timestamped spoken captions into the existing interview-history report flow; this preserves privacy and complete feedback without introducing a second history store.
- Run R2I through an authenticated Gemini streaming server route with sequential project analysis, user cancellation and no automatic retries; keep resume and results tab-local so private documents are never persisted implicitly.
- Drive TechDepth discovery from a shared category catalog and render category-specific local interface posters with explicit availability states, so visuals stay consistent without presenting unlaunched technologies as working courses.
- Keep homepage product and resource previews presentation-only, link them to existing destinations, and label unavailable products honestly; animations must remain local and respect reduced motion without triggering AI or data requests.
- Apply the shared Launch presentation through the root body, PageHero and common card classes; keep specialized interview and learning-tool layouts unchanged so visual updates do not alter workflows.
- Render featured homepage resources as lightweight local interface animations rather than mounting 3D canvases; this avoids GPU work for presentation-only cards.
- Use ProductHero for product-level introductions and the same PremiumCourseCard/CoursePoster for locked, member and free Vault catalogs; shared presentation keeps access and saved course progress independent of visual changes.
- Keep independent TechDepth C source in src/data/techdepth/c.ts, separate from the foundational free C source; reuse presentation but isolate progress keys so editing either course never changes the other.
- Share CourseIntroduction across Vault and TechDepth and ModuleLearningWorkspace across free courses; preserve source content, entitlement checks and original progress keys while unifying presentation.
- Use a catalog-derived non-nested TechDepth course route with individual editable course data files and a shared learning/Q&A workspace with highlighted Markdown, source-preserving revision/resources and slug-scoped browser progress; unfinished courses stay honest showcases and C retains its original content and progress keys.

- Keep new purchase IDs distinct from legacy plans, authorize AI through the database feature-access function, and derive checkout prices server-side from the shared catalog; this preserves purchased benefits without letting yearly or monthly purchases inherit legacy lifetime grants.
- Count free R2I preparations atomically in the database and bind project follow-ups to the same resume fingerprint; this prevents resets and concurrent quota bypass without storing resumes.

- Share payment validation between reconciliation and verification, boundedly read capture state before activation, and refresh the exact payment receipt; this prevents uncaptured charges or older purchases from falsely unlocking membership.
- Show the Premium Vault catalog (posters and module outlines) to everyone, but render the shared pricing checkout instead of lessons, Q&A and progress for visitors without course access; this keeps courses discoverable while protecting paid content.
- Own titles, descriptions, canonicals and social metadata exclusively in TanStack route head() through the shared SEO helpers; legacy Seo callers render nothing to prevent duplicate heads.
- Derive public technology descriptions and discovery from a lightweight SEO catalog without importing paid lesson bodies; exclude private and unfinished course pages from search discovery.
- Load GA4 once from the root layout using the measurement ID read server-side from the GOOGLE_ANALYTICS_MEASUREMENT_ID secret, with Consent Mode defaulting analytics storage to denied until the cookie banner grants it; this keeps the ID configurable and cookies consent-based.
