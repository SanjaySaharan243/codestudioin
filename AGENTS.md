# Architecture rules

- Keep all visual colors, radii, shadows, glass, and motion in semantic tokens and shared classes in `src/styles.css` so every route stays theme-consistent.
- Preserve the `midnight` and `arctic` theme IDs because existing browser preferences depend on them.
- Use glass only for navigation, menus, dialogs, and sticky controls; content cards use solid semantic surfaces to avoid nested blur.
- Create profile rows from an `auth.users` database trigger using signup metadata, because email confirmation can leave the browser unauthenticated immediately after signup.
- Keep external job aggregation disabled and do not expose a jobs section; automated fetching was retired to prevent unnecessary credit usage.
- Keep decorative homepage 3D scenes client-gated and procedurally rendered with shared semantic color tokens, so SSR remains stable and both themes stay aligned.
- Extract resumes with browser-only structural PDF/DOCX parsers, never raw binary strings, so author metadata cannot become candidate identity.
- Run mock interviews through an authenticated streaming TanStack endpoint with server-owned prompts and a wall-clock duration policy, so scoring uses the complete transcript.
- Use the shared Live voice relay and stable audio hook for spoken interviews, with server-verified entitlements before paid startup, server-owned resume instructions, a bounded duration, and final usage draining; this prevents unauthorized billing and dropped conversations.
- Keep live camera media local and assemble timestamped spoken captions into the existing interview-history report flow; this preserves privacy and complete feedback without introducing a second history store.
- Keep R2I's preview workspace client-local and link to existing interview tools; do not claim new AI analysis or persist uploaded resumes until the personalized workflow is implemented.
- Drive TechDepth discovery from a shared category catalog and render category-specific local interface posters with explicit availability states, so visuals stay consistent without presenting unlaunched technologies as working courses.
- Keep homepage product and resource previews presentation-only, link them to existing destinations, and label unavailable products honestly; animations must remain local and respect reduced motion without triggering AI or data requests.
- Apply the shared Launch presentation through the root body, PageHero and common card classes; keep specialized interview and learning-tool layouts unchanged so visual updates do not alter workflows.
- Render featured homepage resources as lightweight local interface animations rather than mounting 3D canvases; this avoids GPU work for presentation-only cards.
- Use ProductHero for product-level introductions and the same PremiumCourseCard/CoursePoster for locked, member and free Vault catalogs; shared presentation keeps access and saved course progress independent of visual changes.
- Use a dedicated TechDepth C workspace with a derived learning/Q&A catalog, original module IDs and browser progress keys, and opt-in shared syntax coloring; this preserves source content and saved progress when presentation numbering changes.