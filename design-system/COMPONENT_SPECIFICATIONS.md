# Component Specifications — chinmayvivek.com

Reusable UI components. Each: appearance, dimensions, spacing, colors, typography, states, hover, mobile behavior.

## Header / navigation
- **Appearance:** Minimal top bar. Left: wordmark "Chinmay Vivek" (display serif, text-primary, 20px desktop / 18px mobile). Right: nav links (About, Experience, Portfolio, Stack, Lab, Contact) + Book a call CTA.
- **Dimensions:** Height 64px desktop / 56px mobile. Full width, sticky or static.
- **Spacing:** Nav links gap 32px. CTA separated by space-6.
- **Colors:** bg #FFFFFF / dark #111316; links text-primary / text-primary-dark; hover color-accent.
- **Typography:** nav label 15px/14px, weight 600, letter-spacing 0.02em.
- **States:** default → hover (color-accent underline, text-underline-offset 3px) → focus-visible (2px solid color-focus ring).
- **Mobile:** Hamburger menu (24px) opens overlay drawer; nav links stack full-width; CTA full-width primary button.

## Buttons
### Primary CTA
- Appearance: solid #F1EFEE (light) / #8B3448 (dark) background, text-primary / #FFFFFF text, 8px radius.
- Dimensions: 44px min height, padding 12px 24px, min width auto.
- Typography: 16px, weight 600, letter-spacing 0.02em.
- States: default → hover (#702033 text on #541624 light; #702033 on #541624 dark) → active (slight scale 0.98) → focus-visible (2px solid color-focus).
- Mobile: full width on mobile.

### Secondary / outline
- Appearance: transparent background, #541624 (light) / #8B3448 (dark) 1px border, same color text, 8px radius.
- States: hover fills background #541624 / #8B3448 with #FFFFFF text.

### Text link
- Appearance: no padding, color-accent text, no border.
- States: hover underline (text-underline-offset 3px), color-accent-hover.

## Technology tags
- Appearance: small rounded badge, #F1EFEE (light) / #1a1d21 (dark) background, color-accent text, 4px radius.
- Dimensions: height 24px, padding 2px 10px, min width auto.
- Typography: 13px code/mono, weight 500, letter-spacing 0.02em.
- States: static (no hover). Mobile: wrap, allow wrap to two lines.

## Project showcase card
- Appearance: white/#1a1d21 surface, 1px #E2DFDE/#282b31 border, 16px radius, elev-ring.
- Dimensions: variable height; image 4:3 or 16:9 content area; content stacked below.
- Spacing: internal 24px; image-to-title space-4; title-to-meta space-2; meta-to-tags space-3.
- Colors: title text-primary; meta text-muted; tags color-accent.
- Typography: title H3 18px/600; meta caption 13px; tags 13px mono.
- States: hover subtle lift (translateY −2px) and border-color color-accent; focus-visible ring.
- Mobile: full-width card, image 16:9, stack vertical.

## Project metadata
- Appearance: inline row of badges/chips separated by dots.
- Spacing: gap space-2 between items.
- Typography: caption 13px/600, text-muted.
- Colors: text-muted; dot #858B91/#84919D.
- Mobile: wrap, stack if needed.

## Experience timeline
- Appearance: vertical line (1px #E2DFDE/#282b31) on left; entries as cards or rows alternating left/right on desktop, single stack on mobile.
- Dimensions: line full height of section; entry padding space-6 vertical.
- Colors: line border; dot accent color-accent (8px circle).
- Typography: role H4 16px/600; org text-secondary; dates caption text-muted; description body small.
- Mobile: single column, line on left, entries full width.

## Section headings
- Appearance: eyebrow (overline, 13px/600, letter-spacing 0.02em, text-muted) + headline (section headline 32px/500, text-primary).
- Spacing: eyebrow-to-headline space-2; headline-to-body space-6.
- Mobile: eyebrow 12px, headline 26px.

## Profile elements
- Appearance: name H1 display serif 56px/400; role line text-secondary 17px; intro body 17px.
- Colors: text-primary / text-secondary.
- Mobile: H1 40px.

## Contact elements
- Appearance: minimal form-like block or contact list; email/social links as text links.
- Colors: text-primary labels, color-accent links.
- Typography: labels 15px/600, values body 17px.
- Mobile: stack, full width.

## Footer
- Appearance: two columns (left: name + one-line descriptor + copyright; right: nav links + social icons).
- Spacing: section-y vertical padding; column gap space-12.
- Colors: bg surface #F1EFEE/#1a1d21; text text-secondary; links color-accent.
- Typography: small 13px/600, letter-spacing 0.02em.
- Mobile: single column stacked.

## Theme switcher
- Appearance: toggle button (sun/moon icons), 36×36, 8px radius, #F1EFEE/#1a1d21 surface, 1px border.
- States: toggle position shifts on state change; focus-visible ring.
- Mobile: same, placed in header or drawer.

## Language selector (if applicable)
- Appearance: dropdown or button pair (EN/other), 36px height, surface background, 1px border.
- Typography: 15px/600.
- States: focus ring.
