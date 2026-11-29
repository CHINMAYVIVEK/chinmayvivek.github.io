# Spacing & Layout System — chinmayvivek.com

A consistent foundation built on an 8px base unit. Intentional whitespace; strong hierarchy; no repetitive layouts.

## Base unit
8px. All spacing values are multiples of 4px (4/8/12/16/20/24/28/32/40/48/56/64/80/96).

## Containers
| Token | Value | Use |
|---|---|---|
| container-max | 1280px | Page content width |
| container-gutter-desktop | 24px | Side padding ≥1024px |
| container-gutter-tablet | 16px | 640–1023px |
| container-gutter-phone | 16px | ≤639px |

Content centers within the container. Hero and full-bleed sections may extend to the viewport edge; core content never exceeds container-max.

## Grids
- **Desktop (1440px):** 12-column implicit grid via CSS Grid; primary content 8/12, sidebar/meta 4/12 where applicable
- **Tablet (768px):** 2-column or single-column; gutters 16px
- **Mobile (390px):** Single-column; gutters 16px; stack vertically

Breakpoints: 1024px (tablet), 640px (phone). Use `min-width` media queries mobile-first.

## Section spacing
| Token | Desktop | Tablet | Phone |
|---|---|---|---|
| section-y | 96px | 64px | 40px |
| section-divider | 1px #E2DFDE (light) / #282b31 (dark) between sections |

Sections alternate white and off-white surfaces; no maroon section backgrounds.

## Component spacing
| Token | Value |
|---|---|
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-5 | 20px |
| space-6 | 24px |
| space-8 | 32px |
| space-12 | 48px |

Internal padding: cards 24px (desktop) / 16px (mobile); hero content 40–64px vertical.

## Border radius
| Token | Value | Use |
|---|---|---|
| radius-sm | 4px | chips, small tags |
| radius-md | 8px | cards, panels |
| radius-lg | 16px | feature containers |
| radius-pill | 9999px | badges, avatars only |

No pill-shaped primary CTAs. Buttons: 8px radius minimum.

## Shadows / elevation
Minimal shadow system — depth from color contrast between dark/light sections.
- elev-flat: none (page surface, text blocks)
- elev-ring: `0 0 0 1px #E2DFDE` (cards on white)
- elev-raised: `0 1px 2px color-mix(in oklab, #252326, transparent 92%)` (floating panels sparingly)

## Dividers
- Hairline: 1px #E2DFDE (light) / #282b31 (dark)
- Section divider: full-width hairline between content sections
- Never use colored or gradient dividers

## Responsive behavior
- 1440px desktop: multi-column, generous whitespace
- 1280px laptop: same as desktop, slightly tighter gutters
- 768px tablet: 2-column → single-column transitions; section-y 64px
- 390px mobile: single-column, stacked, section-y 40px, touch targets ≥44px

Do not simply shrink the desktop design; make deliberate layout decisions per viewport.
