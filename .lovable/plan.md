# Animated 3D visuals for featured homepage cards

## Goal
Add polished, lightweight moving 3D artwork to the two large homepage cards: **Projects with Code** and **AI Mock Interview**, without changing their text, links, pricing, or behavior.

## Implementation
- Add a reusable client-safe 3D card visual component using React Three Fiber.
- Create a layered project-folder scene with floating code files, subtle depth, and restrained motion.
- Create an AI interview scene with an interviewer orb, microphone/audio forms, and scoring elements.
- Mount each scene only in its matching featured card and retain clear space for the existing card copy.
- Add shared semantic styling for the visual stage, light/dark themes, reduced motion, and mobile sizing.
- Keep rendering efficient with simple procedural geometry, capped pixel density, and no remote assets.

## Technical details
- Install the React 19-compatible Three.js packages: `three`, `@react-three/fiber`, `@react-three/drei`, and `@types/three`.
- Gate the canvases until the browser is mounted so homepage server rendering remains safe.
- Animate with frame-time-based motion and pause continuous movement for users who prefer reduced motion.
- Record the reusable 3D-card architecture in `AGENTS.md`.

## Verification
- Confirm both scenes render and move on the homepage at desktop and mobile widths.
- Confirm both cards still navigate to their original destinations.
- Check light and dark themes, reduced-motion behavior, browser console, and the latest preview build.
