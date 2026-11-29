# Design System — chinmayvivek.com

This document is the unified overview of the design system. Every token, component, page, and interaction decision across the project traces back here or to its owning spec.

## Source of truth hierarchy
1. Mockups (HTML/CSS) — approved visual reference for each page
2. IMPLEMENTATION_HANDOFF.md — how to build in Next.js App Router + TypeScript
3. COMPONENT_SPECIFICATIONS.md — reusable UI components
4. PAGE_SPECIFICATIONS.md — page structure and content hierarchy
5. COLOR_TOKENS.md — the only approved source for colors
6. TYPOGRAPHY.md — type scale, fonts, leading, letter-spacing
7. SPACING_AND_LAYOUT.md — containers, grids, breakpoints, radius, shadows
8. INTERACTION_AND_MOTION.md — durations, easing, behavior
9. RESPONSIVE_GUIDELINES.md — per-viewport layout decisions
10. ACCESSIBILITY_GUIDELINES.md — WCAG AA, keyboard, focus, semantic HTML
11. DESIGN_BRIEF.md — positioning, audience, real content inventory

## Brand identity
- **Name:** Chinmay Vivek
- **Brand colors:** MAROON × STEEL GREY
- **Primary accent:** Maroon 800 (#541624) — functional only, never decorative (≤2 accent uses per screen)
- **Secondary structure:** Steel Grey
- **Dominant surfaces:** white and off-white (≈70% of surface area)
- **Supporting surfaces:** steel grey (≈20%)
- **Accent:** maroon (≈10%)
- **Primary typography:** charcoal (#252326)

## Design principles
- Editorial and understated; every element serves content, hierarchy, identity, or usability.
- Strong visual hierarchy through typography, scale, and whitespace — not decoration.
- Intentional whitespace; avoid repetitive layouts.
- Light mode is the primary experience; dark mode is independently designed, not a palette inversion.
- Responsive by deliberate layout, not simple shrinking (1440 / 1280 / 768 / 390).
- WCAG AA contrast, visible focus states, keyboard navigation, reduced-motion support.
- No AI-generated clichés: no gradients, orbs, glassmorphism, 3D decor, AI-brain illustrations, fake terminals, excessive rounded cards, gradient text, generic SaaS sections.

## Visual vocabulary
- Display serif for conviction (hero, section headlines)
- Sans-serif for UI and detail (navigation, labels, metadata)
- Monospace for facts and code (stack tags, tech labels, code snippets)
- Hairline rules (1px) as dividers
- Minimal border radius (4–16px); no pill-shaped CTAs as default
- Single functional accent color; steel grey for all secondary structure

## How to read the token specs
All colors are referenced by semantic token name, never by raw hex in components. The implementation agent maps each semantic token to a CSS variable per IMPLEMENTATION_HANDOFF.md. The same token name must resolve identically in light and dark themes.

## Consistency rule
The visual designs (mockups) and written specifications must remain consistent. If a mockup shows a value not in a spec, the spec governs and the mockup must be updated — never the reverse.
