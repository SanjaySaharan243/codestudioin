# CodeStudio Apple-style redesign

## Goal
Transform CodeStudio into a consistent premium Apple/macOS/iOS-inspired learning platform while preserving every existing page, route, feature, payment flow, entitlement, and piece of content.

## Implementation

### 1. Establish the shared visual system
- Replace the current typography with the Apple system font stack across headings and body copy.
- Retune Midnight and Arctic into the requested AMOLED dark and Apple-gray light palettes using semantic tokens only.
- Standardize 20px content cards, pill or 12px controls, hairline borders, restrained shadows, system accent colors, and accessible focus states.
- Add reusable navigation glass, bento, app-icon, code-flashcard, segmented-control, premium-border, and reflection styles.
- Apply tactile spring transitions, press feedback, smooth scrolling, reduced-motion fallbacks, and reduced-transparency fallbacks.
- Remove the remote font import and obsolete hand-written browser prefixes.

### 2. Redesign shared chrome and primitives
- Turn the desktop navigation into a centered floating glass bar with a subtle scrolled edge; preserve all menus, notifications, account actions, mobile drawer, and destinations.
- Restyle the footer, buttons, cards, badges, dialogs, inputs, tabs, and common page headers so every existing page inherits the new language.
- Keep glass primarily on navigation, sticky controls, menus, and modals; use solid/translucent content surfaces to avoid nested blur.

### 3. Recompose the homepage
- Build a keynote-style first screen around “Crack Your Dream Tech Job,” the existing proof points, calls to action, and live dashboard preview.
- Present How It Works as a sequential four-step flow.
- Convert AI Studio and “Everything You Need to Get Hired” into responsive asymmetric bento grids without changing destinations or purchase behavior.
- Restyle preparation tracks, courses, company preparation, Core CS, metrics, success content, and activity areas with the same visual system.

### 4. Apply page-specific treatments
- **Roadmaps and courses:** premium learning-path surfaces, clear progress hierarchy, and consistent lesson/module navigation.
- **AI Studio:** focused bento tool launcher and polished working states for interview, resume, tutor, and interview-kit tools.
- **Pricing:** elevated plan panels, a prominent iridescent Pro Lifetime treatment, segmented plan controls where applicable, and a refined responsive comparison table with check pills.
- **Company Prep:** app-icon-style company tiles with preserved logos, tags, filters, and links.
- **Core CS:** code-flashcard presentation for OS, DBMS, CN, and OOP content.
- **Dashboard:** denser macOS-style command center for goals, progress, tasks, activity, and quick links.
- Extend the shared treatment across remaining content, auth, policy, and utility pages through the redesigned primitives and page-shell styles.

### 5. Quality checks
- Check representative public and signed-in flows at desktop and mobile sizes in both Arctic and Midnight themes.
- Verify navigation menus, filters, dialogs, pricing actions, course progress, dashboard data, and company/job cards remain functional.
- Check text fitting, contrast at clear/tinted glass levels, focus visibility, reduced motion, reduced transparency, runtime errors, and the latest build status.

## Technical details
- Continue using the existing TanStack routes and React components; do not change URLs or business logic.
- Use Tailwind v4 semantic tokens in `src/styles.css` and existing design-system primitives rather than hardcoded component colors.
- Keep the existing theme storage contract (`midnight` / `arctic`) so current user preferences continue to work.
- Record the shared Apple design-system architecture in `AGENTS.md` during implementation.

## Scope guardrails
- No new products, pricing, backend behavior, or marketing claims.
- No copied demo content from discarded visual prototypes.
- No publishing as part of the redesign unless explicitly requested.
