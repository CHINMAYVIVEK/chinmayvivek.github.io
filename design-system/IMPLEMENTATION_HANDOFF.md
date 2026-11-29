# Implementation Handoff — chinmayvivek.com

For the future AI coding agent implementing this in Next.js App Router + TypeScript. Design-only phase complete; no Next.js code was produced here.

## Source of truth (in order)
1. Approved HTML/CSS mockups — visual reference for each page
2. DESIGN_SYSTEM.md — design foundation
3. COLOR_TOKENS.md — the only approved source for colors
4. TYPOGRAPHY.md — type scale, fonts, leading, letter-spacing
5. SPACING_AND_LAYOUT.md — layout rules
6. COMPONENT_SPECIFICATIONS.md — reusable UI components
7. PAGE_SPECIFICATIONS.md — page structure
8. RESPONSIVE_GUIDELINES.md / ACCESSIBILITY_GUIDELINES.md / INTERACTION_AND_MOTION.md — implementation requirements

## The implementer must NOT
- Invent new brand colors (use COLOR_TOKENS.md only)
- Change approved typography
- Modify the spacing system arbitrarily
- Introduce generic templates or SaaS landing-page sections
- Replace real website content with fictional content
- Add unapproved visual effects (gradients, glassmorphism, 3D, orbs, AI-brain illustrations, fake terminals)
- Deviate from approved mockups without explicit approval

## Token → CSS variable mapping
```css
:root {
  --color-bg: #FFFFFF;
  --color-surface: #F1EFEE;
  --color-fg: #252326;
  --color-fg-secondary: #62666B;
  --color-fg-muted: #858B91;
  --color-border: #E2DFDE;
  --color-accent: #541624;
  --color-accent-hover: #702033;
  --color-accent-on: #FFFFFF;
  --color-focus: #541624;
  --color-success: #16a34a;
  --color-warn: #eab308;
  --color-error: #dc2626;
  --color-info: #65727E;
  --color-disabled: #DCE1E5;

  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 20px; --space-6: 24px; --space-8: 32px; --space-12: 48px;

  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 16px; --radius-pill: 9999px;

  --motion-fast: 150ms; --motion-base: 200ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);

  --container-max: 1280px;
  --section-y-desktop: 96px; --section-y-tablet: 64px; --section-y-phone: 40px;

  --text-display: 56px; --text-section: 32px; --text-h1: 28px; --text-h2: 22px;
  --text-h3: 18px; --text-body: 17px; --text-caption: 13px; --text-code: 13px;

  --leading-body: 1.6; --leading-tight: 1.1;

  --font-display: "Source Serif 4", Georgia, serif;
  --font-body: Inter, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
[data-theme="dark"] {
  --color-bg: #111316;
  --color-surface: #1a1d21;
  --color-fg: #E8E6E4;
  --color-fg-secondary: #B5BEC6;
  --color-fg-muted: #84919D;
  --color-border: #282b31;
  --color-accent: #8B3448;
  --color-accent-hover: #702033;
  --color-focus: #8B3448;
  --color-disabled: #282b31;
}
```

## Next.js App Router notes
- Use `next/font` for Inter/Source Serif 4 with fallback chain per TYPOGRAPHY.md.
- Theme via `next-themes` or a `ThemeProvider` toggling `data-theme` on `<html>`.
- Components: client components only where interactivity needed (theme switcher, mobile drawer, scroll reveals); rest server components.
- Layout: root layout with header/footer; pages under `app/[page]/page.tsx`.
- Images: `next/image` with `alt` text; project screenshots content-bearing.
- Responsive: Tailwind or CSS modules with breakpoints 1024/640.

## Real content source
Pull all copy from chinmayvivek.com (captured in DESIGN_BRIEF.md). Do not fabricate clients, testimonials, metrics, or contact details. "Book a call" = Cal.com (no specific URL to invent).

## Deliverables location
All docs and mockups live in this project folder; mockups are HTML/CSS files named per page (see mockup index).
