# Interaction & Motion — chinmayvivek.com

Subtle and purposeful. Motion expresses state change, hierarchy, or causality — never decoration. Respects `prefers-reduced-motion`.

## Durations & easing
| Token | Value | Use |
|---|---|---|
| motion-fast | 150ms | hover states, focus rings, small interactions |
| motion-base | 200ms | button press, toggle, drawer open |
| ease-standard | cubic-bezier(0.2, 0, 0, 1) | all entrances/exits |
| exit factor | 60–70% of entrance | exits |

## Page transitions
- Cross-fade between pages, 200ms, ease-standard. No sliding, no bounce, no parallax.
- On reduced motion: instant or 100ms fade.

## Navigation interactions
- Header links: hover underline (text-underline-offset 3px), 150ms color transition.
- Mobile drawer: slide/fade 200ms; backdrop fade; body scroll lock.
- Focus states: 2px solid color-focus ring, always visible on keyboard.

## Hover states
- Buttons: background/text color shift, 150ms, no transform on primary, subtle scale 0.98 on active.
- Project cards: translateY −2px, border-color to color-accent, 200ms.
- Links: underline appear, 150ms.
- No hover that turns text gray or lighter.

## Project interactions
- Card hover lift (above). Tech tags static (no hover).
- Case study images: content-bearing, full frame; no hover zoom, no parallax.
- External links: open new tab, indicated by icon or text "(external)".

## Scroll reveals
- Elements fade in from translateY 8px over 300ms as they enter viewport, staggered 30–50ms per list item.
- Only on first load or scroll into view; no looped animation.
- On reduced motion: no scroll reveal (content visible immediately).

## Entrance animations
- Hero content: staggered fade-in (heading 200ms, intro 300ms, CTA 400ms).
- Section headings: subtle fade 200ms.
- Max one animated element group per section.

## Button interactions
- Default → hover → active (scale 0.98, 100ms) → focus-visible ring.
- Disabled: no interaction, opacity via disabled token.

## Focus states
- Every interactive element: 2px solid color-focus ring (box-shadow so no layout shift), border-radius 2px.
- Visible on keyboard tab; never removed.

## Reduced motion
- `prefers-reduced-motion: reduce` → all animations disabled or reduced to 100ms fades; scroll reveals off; no parallax.

## What to avoid
- Excessive motion, bouncing, parallax, looping animations, hero autoplay video, decorative reveals on every element.
