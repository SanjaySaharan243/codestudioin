# Architecture rules

- Keep all visual colors, radii, shadows, glass, and motion in semantic tokens and shared classes in `src/styles.css` so every route stays theme-consistent.
- Preserve the `midnight` and `arctic` theme IDs because existing browser preferences depend on them.
- Use glass only for navigation, menus, dialogs, and sticky controls; content cards use solid semantic surfaces to avoid nested blur.