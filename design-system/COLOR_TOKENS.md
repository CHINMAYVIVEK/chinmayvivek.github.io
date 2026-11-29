# Color Tokens — chinmayvivek.com

The only approved source for colors. Implementation agents must use these exact tokens. No new colors may be introduced.

## Light theme (primary)

### Maroon (brand accent — functional only)
| Token | HEX | RGB | Role |
|---|---|---|---|
| maroon-900 | #3B101B | 59,16,27 | Darkest maroon; dark-section accents, small emphasis |
| maroon-800 | #541624 | 84,22,36 | **Primary brand color.** Links, CTA borders, focus accents |
| maroon-700 | #702033 | 112,32,51 | Interactive links, hover states (light theme) |
| maroon-600 | #8B3448 | 139,52,72 | Lighter maroon; dark-theme interactive accent (min. 18px/bold) |

### Steel Grey (secondary structure)
| Token | HEX | RGB | Role |
|---|---|---|---|
| steel-900 | #35404A | 53,64,74 | Dark cards, dark-section backgrounds |
| steel-800 | #4B5864 | 75,88,100 | Secondary text on dark, muted structure |
| steel-700 | #65727E | 101,114,126 | Borders on dark surfaces, secondary UI |
| steel-600 | #84919D | 132,145,157 | Dark-theme muted text, dividers on dark |
| steel-400 | #B5BEC6 | 181,190,198 | Dark-theme small links, light structure |
| steel-200 | #DCE1E5 | 220,225,229 | Light borders, subtle dividers |
| steel-100 | #EDF0F2 | 237,240,242 | Off-white panels, secondary surfaces |

### Neutrals
| Token | HEX | RGB | Role |
|---|---|---|---|
| bg | #FFFFFF | 255,255,255 | Main background |
| off-white | #F8F7F6 | 248,247,246 | Off-white background |
| surface | #F1EFEE | 241,239,238 | Panel/card surface |
| text-primary | #252326 | 37,35,38 | Primary typography (charcoal) |
| text-secondary | #62666B | 98,102,107 | Secondary text |
| text-muted | #858B91 | 133,139,145 | Muted/caption text (large text or bold only — see contrast) |
| border | #E2DFDE | 226,223,222 | Hairline dividers |

## Dark theme (independently designed, not an inversion)

| Token | HEX | RGB | Role |
|---|---|---|---|
| bg-dark | #111316 | 17,19,22 | Main background |
| surface-dark | #1a1d21 | 26,29,33 | Card/panel surface |
| text-primary-dark | #E8E6E4 | 232,230,228 | Primary typography |
| text-secondary-dark | #B5BEC6 | 181,190,198 | Secondary text |
| text-muted-dark | #84919D | 132,145,157 | Muted/caption text |
| border-dark | #282b31 | 40,43,49 | Hairline dividers |
| accent-dark | #8B3448 | 139,52,72 | Maroon 600 — dark-theme brand accent (large/bold only) |
| accent-dark-hover | #702033 | 112,32,51 | Maroon 700 — pressed/hover on dark |

## Semantic token names (for CSS variables)
| Semantic | Light | Dark | Notes |
|---|---|---|---|
| --color-bg | #FFFFFF | #111316 | page background |
| --color-surface | #F1EFEE | #1a1d21 | cards, panels |
| --color-fg | #252326 | #E8E6E4 | primary text |
| --color-fg-secondary | #62666B | #B5BEC6 | secondary text |
| --color-fg-muted | #858B91 | #84919D | captions, metadata |
| --color-border | #E2DFDE | #282b31 | dividers, hairlines |
| --color-accent | #541624 | #8B3448 | brand accent (links, CTA borders) |
| --color-accent-hover | #702033 | #702033 | link hover, pressed |
| --color-accent-on | #FFFFFF | #FFFFFF | label on saturated maroon |
| --color-focus | #541624 | #8B3448 | focus ring color |
| --color-success | #16a34a | #16a34a | success states |
| --color-warn | #eab308 | #eab308 | warning states |
| --color-error | #dc2626 | #dc2626 | error states |
| --color-info | #65727E | #B5BEC6 | information states |
| --color-disabled | #DCE1E5 | #282b31 | disabled UI |

## Color usage rules (70/20/10)
- ≈70% white and neutral surfaces (bg, off-white, surface)
- ≈20% steel grey and supporting surfaces
- ≈10% maroon accents — selective, for emphasis and brand recognition only
- Maroon must never be a section background
- Maroon is functional: links, CTA borders, focus states, small emphasis marks
- No gradients, no blue/purple/neon, no colors outside this file

## Component color mapping
| Component | Light | Dark |
|---|---|---|
| Primary button text | #252326 on #F1EFEE | #FFFFFF on #8B3448 |
| Primary button border | #F1EFEE | #8B3448 |
| Primary button hover | #578bfa→not used; use #702033 text on #541624 | #702033 on #541624 |
| Outline button | transparent bg, #541624 border, #541624 text | transparent bg, #8B3448 border, #8B3448 text |
| Text link | #541624, underline on hover | #8B3448 (≥18px/bold) or #B5BEC6 (small) |
| Link hover | #702033 | #702033 |
| Focus ring | 2px solid #541624 | 2px solid #8B3448 |
| Disabled | #DCE1E5 bg, #858B91 text | #282b31 bg, #65727E text |
| Badge accent | #541624 text on #F8F7F6 | #8B3448 text on #1a1d21 |
| Divider | #E2DFDE | #282b31 |

## Contrast checks (WCAG AA)
Normal text requires ≥4.5:1 against background; large text (≥18px or 14px bold) requires ≥3:1.

| Pair | Contrast | Result |
|---|---|---|
| #252326 on #FFFFFF | ≈13.5:1 | Pass AAA |
| #62666B on #FFFFFF | ≈5.9:1 | Pass AA |
| #858B91 on #FFFFFF | ≈3.4:1 | Pass large-text AA only — use muted at ≥18px/bold, else use #62666B |
| #541624 on #FFFFFF | ≈14.2:1 | Pass AAA |
| #541624 on #F1EFEE | ≈13.7:1 | Pass AAA |
| #E2DFDE on #FFFFFF | ≈1.1:1 | Decorative hairline only — never for text |
| #E8E6E4 on #111316 | ≈13.2:1 | Pass AAA |
| #B5BEC6 on #111316 | ≈7.5:1 | Pass AAA |
| #84919D on #111316 | ≈4.6:1 | Pass AA (normal) |
| #8B3448 on #111316 | ≈2.1:1 | Fail for small text — dark-theme accent only at ≥18px/bold or on light surfaces |
| #702033 on #111316 | ≈2.9:1 | Fail for small text — hover/pressed state only |

## Colors that must NOT be used
- Any blue, purple, or neon gradient
- Any color not listed above (no arbitrary brand extensions)
- Maroon as a section background
- Gradient text
- Glowing orbs, drop-shadow color tints, glassmorphism fills
