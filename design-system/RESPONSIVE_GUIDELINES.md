# Responsive Guidelines — chinmayvivek.com

Deliberate layouts per viewport, not simple shrinking. Breakpoints: 1024px (tablet), 640px (phone), mobile-first.

## Viewport targets
| Viewport | Width | Grid | Section-y | Container gutter |
|---|---|---|---|---|
| Desktop | 1440px | 12-col; primary 8/12 + meta 4/12 | 96px | 24px |
| Laptop | 1280px | same as desktop | 96px | 24px |
| Tablet | 768px | 2-col → 1-col | 64px | 16px |
| Mobile | 390px | 1-col, stacked | 40px | 16px |

## Homepage per viewport
- **1440/1280:** Hero 1.3fr text / 1fr image (or text-only editorial). Project grid 3 cols. Capabilities 3 column groups.
- **768:** Hero single column. Project grid 2 cols. Capabilities 2 cols.
- **390:** Hero single column, H1 40px, intro full width. Project cards full width, stacked. Capabilities single column list.

## About per viewport
- Desktop: intro text + strengths side by side or stacked with wide measure.
- Tablet/Mobile: single column, readable line length 65ch max.

## Expertise per viewport
- Desktop: two equal columns (AI & ML / Product & systems).
- Tablet/Mobile: single column, grouped sections stacked.

## Projects per viewport
- Desktop: featured large card + 3-column grid.
- Tablet: 2-column grid.
- Mobile: single column, full-width cards.

## Case study per viewport
- Desktop: hero + two-column body/visuals.
- Tablet/Mobile: single column, visuals full width above body.

## Experience per viewport
- Desktop: alternating timeline.
- Tablet/Mobile: single vertical stack, timeline dot on left.

## Contact per viewport
- Desktop: intro + contact list side by side.
- Tablet/Mobile: stacked.

## Universal mobile rules
- Touch targets ≥44px.
- Body text ≥16px.
- Line length 35–60 chars.
- Nav collapses to drawer; CTA full width.
- Section-y 40px; container gutter 16px.
- No horizontal scrolling.
