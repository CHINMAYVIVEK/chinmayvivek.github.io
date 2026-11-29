# Typography System — chinmayvivek.com

Expressive but restrained. A clear type scale with deliberate line length. No oversized headings on every section.

## Font families (web-safe stacks; licensed faces may be swapped later with identical fallback behavior)
- **Display:** `"Source Serif 4", "Source Serif", Georgia, "Times New Roman", serif` — hero and section headlines, conviction copy
- **Body / UI:** `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif` — navigation, labels, body, metadata
- **Code / mono:** `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace` — tech tags, code snippets, facts

Maximum 2 typefaces plus mono. Always declare a system fallback chain. Never `font-family: system-ui` alone on a heading.

## Type scale (desktop → mobile)
| Role | Size (desktop) | Size (mobile) | Weight | Line height | Letter-spacing | Color |
|---|---|---|---|---|---|---|
| Display hero | 56px | 40px | 400 | 1.10 | −0.02em | text-primary |
| Section headline | 32px | 26px | 500 | 1.20 | −0.01em | text-primary |
| H1 | 28px | 24px | 500 | 1.25 | −0.01em | text-primary |
| H2 | 22px | 20px | 500 | 1.30 | 0 | text-primary |
| H3 | 18px | 17px | 600 | 1.40 | 0 | text-primary |
| H4 | 16px | 16px | 600 | 1.45 | 0 | text-primary |
| H5 | 15px | 15px | 600 | 1.50 | 0 | text-secondary |
| H6 | 14px | 14px | 600 | 1.50 | 0 | text-muted |
| Body | 17px | 16px | 450 | 1.60 | 0 | text-primary |
| Body small | 15px | 15px | 450 | 1.55 | 0.01em | text-secondary |
| Caption | 13px | 13px | 600 | 1.50 | 0.02em | text-muted |
| Label / nav | 15px | 14px | 600 | 1.30 | 0.02em | text-primary |
| Code / tech tag | 13px | 13px | 500 | 1.40 | 0.02em | text-accent |

Three-weight system: Read (400/450), Emphasize (500/600), Announce (500/600 for headlines). Avoid 700+.

## Line length
Body copy max-width: 65ch (≈50–75 characters). Hero intro max-width: 72ch.

## Leading notes
Latin display uses tight leading (1.10–1.25). Body reading uses 1.60. All copy is Latin; no CJK overrides apply to this artifact.

## ALL CAPS
Never used for body. If used for a label/kicker, letter-spacing ≥0.06em. No ALL CAPS headings in this design.

## Text color usage
- Headings: text-primary (charcoal)
- Body: text-primary
- Supporting/metadata: text-secondary
- Captions/overlines: text-muted (≥18px or bold only)
- Links: color-accent (maroon-800 light / maroon-600 dark)
- Code/tech tags: color-accent

## Responsive typography
Scale down hero and section headlines at mobile (per table). Body stays readable (≥16px). Line height relaxes slightly on mobile (1.60 → 1.55–1.60 preserved). Letter-spacing stays at 0 for body; 0.01–0.02em for small/caps.

## What to avoid
- Display text without negative tracking (Latin only)
- More than 3–4 type sizes above the fold
- Justified body text
- Serif + slab mixed without role split
- Oversized headings on every section — reserve display scale for hero and major section breaks
