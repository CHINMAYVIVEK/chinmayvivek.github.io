# Accessibility Guidelines — chinmayvivek.com

WCAG AA target. Document requirements for implementation.

## Contrast
- Normal text vs background ≥4.5:1; large text (≥18px or 14px bold), icons, essential graphics ≥3:1.
- Audit dark mode independently; never infer from light.
- Muted text #858B91 (light) ≈3.4:1 on white — use only ≥18px/bold; otherwise use #62666B.
- Dark-theme maroon accent #8B3448 ≈2.1:1 on #111316 — use only ≥18px/bold or on light surfaces; small links use #B5BEC6.

## Keyboard navigation
- All interactive elements reachable via Tab in logical DOM order.
- Visible focus indicator on every interactive element: 2px solid color-focus ring.
- No focus trapping without escape.

## Focus states
- Every button, link, input, toggle: 2px solid color-focus (box-shadow, no layout shift), border-radius 2px.
- Focus never removed via `outline: none` without replacement ring.

## Readable typography
- Body ≥16px; line height 1.5–1.75; line length 45–75ch.
- Text survives system font scaling without breaking layout.
- No justified body text.

## Accessible button states
- Buttons have accessible names (text or aria-label).
- Disabled buttons: `aria-disabled="true"`, no hover/focus interaction.
- Toggle buttons (theme): `aria-pressed`, label.

## Semantic content hierarchy
- One H1 per page; H2–H6 in order; no skipped levels.
- Landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- Lists as `<ul>`/`<ol>`; tables only for tabular data.

## Reduced motion
- `prefers-reduced-motion: reduce` disables scroll reveals, parallax, looping animation; reduces transitions to ≤100ms fades.

## Touch-friendly mobile
- Touch targets ≥44px.
- Tap targets spaced ≥8px apart.
- No hover-dependent content on mobile.

## Images
- Content-bearing images (project screenshots, hero) have alt text; decorative images `aria-hidden`.
- No text inside images that isn't also in HTML.

## Colors
- Never rely on color alone — pair with text, icons, or shape (e.g., tags have text labels).
