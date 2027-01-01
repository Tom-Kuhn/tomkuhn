# Design System — Formal Precision

> Authoritative visual, typographic, colour, and interaction specification for `tomkuhn.co.uk`.
> Grounded in `PRODUCT.md` and verified for **WCAG 2.2 Level AAA** across Light (default) and Dark modes.

---

## 1. Visual World & Architecture

**World:** *Formal Precision* — modern technical editorial built on alternating subtle surface bands, generous spacing, restrained architectural schematics, and strictly separated typography.

- **Spatial grouping over rule clutter:** Top-level page rhythm alternates full-bleed `--bg-canvas` (`#FAFBF9`) and `--bg-surface` (`#F1F3EF`) bands instead of stacking heavy black divider lines. Hairline `1px` rules (`--border-subtle`) appear only between adjacent list items or sibling case studies, never under the last item in a list.
- **Frosted architectural chrome:** Sticky top navigation shares `--bg-surface` with the footer (with translucent `backdrop-filter: blur(14px)` where supported, opaque fallback, and `prefers-reduced-transparency: reduce` respect).
- **Breakpoints (consolidated to 3 tiers):** `44rem` (704px — desktop nav & 2-col layouts), `54rem` (864px — masthead & footer columns), `60rem` (960px — 4fr/8fr asymmetric editorial bands & sticky rails).

---

## 2. Colour System (Verified WCAG 2.2 AAA)

The site defaults to **Light Mode** (`<meta name="color-scheme" content="light">`) and switches cleanly to **Obsidian Pine Dark Mode** via the persisted header toggle (keeping `<meta name="theme-color">` and `aria-pressed` synchronized).

### Light Mode (Default)

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--bg-canvas` | `#FAFBF9` | Primary page ground | — |
| `--bg-surface` | `#F1F3EF` | Alternating bands, header, footer, code/schematic surface | — |
| `--bg-elevated` | `#FFFFFF` | Inputs, hover button fills, logo plates | — |
| `--ink-primary` | `#111312` | Display headings, primary copy | **17.97:1** on canvas · **16.71:1** on surface |
| `--ink-secondary` | `#353D39` | Supporting narrative prose | **10.77:1** on canvas · **10.01:1** on surface |
| `--ink-muted` | `#444E49` | Dates, reading time, captions, metadata labels | **8.32:1** on canvas · **7.73:1** on surface |
| `--accent` | `#03573B` | Signal Pine — links, underlines, active bars, primary CTAs | **8.25:1** on canvas · **7.67:1** on surface · **7.64:1** on subtle |
| `--accent-hover` | `#023D29` | Pressed / hover accent ink | **11.73:1** on canvas · **10.85:1** on subtle |
| `--accent-subtle` | `#E4F3EC` | Soft pine highlight / selection wash | **7.64:1** with `--accent` · **10.85:1** with `--accent-hover` |
| `--accent-ink` | `#FFFFFF` | Text on solid `--accent` primary buttons | **8.56:1** on `--accent` |
| `--border-subtle` | `#D4D9D5` | Non-interactive list/band hairlines | — |
| `--border-strong` | `#59635D` | Interactive inputs, pager cards, buttons | **6.24:1** on white · **6.01:1** on canvas |
| `--error` | `#8C161D` | Validation errors (always paired with icon + text) | **9.00:1** on canvas · **8.38:1** on error-bg |
| `--error-bg` | `#FBF0F1` | Validation error summary surface | — |
| `--focus-ring` | `#03573B` | `:focus-visible` 3px outline with 3px offset | **8.25:1** on canvas |

### Dark Mode (Obsidian Pine)

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--bg-canvas` | `#0D100F` | Primary page ground | — |
| `--bg-surface` | `#151B18` | Alternating bands, header, footer, code/schematic surface | — |
| `--bg-elevated` | `#1C2420` | Inputs, hover button fills, modals | — |
| `--ink-primary` | `#F5F7F5` | Display headings, primary copy | **17.76:1** on canvas · **16.23:1** on surface |
| `--ink-secondary` | `#CCD6D1` | Narrative prose | **12.85:1** on canvas · **11.74:1** on surface |
| `--ink-muted` | `#AEBCB5` | Metadata, dates, captions | **9.71:1** on canvas · **8.87:1** on surface |
| `--accent` | `#7ADBB9` | Luminous Mineral Pine — links, active bars, primary CTAs | **11.53:1** on canvas · **10.53:1** on surface |
| `--accent-hover` | `#A1EBD1` | Hover highlight ink | **13.95:1** on canvas |
| `--accent-subtle` | `#142B23` | Deep pine tint wash | **10.95:1** with `--accent-hover` |
| `--accent-ink` | `#0A1410` | Text on solid `--accent` primary buttons | **11.30:1** on `--accent` |
| `--border-subtle` | `#28332E` | Non-interactive hairlines | — |
| `--border-strong` | `#84948C` | Interactive boundaries | **4.99:1** on elevated · **6.01:1** on canvas |
| `--error` | `#FF9DA3` | Validation errors | **9.66:1** on canvas |
| `--focus-ring` | `#7ADBB9` | `:focus-visible` 3px outline with 3px offset | **11.53:1** on canvas |

---

## 3. Strictly Separated Typography System

Self-hosted SIL OFL variable WOFF2 fonts live in `assets/fonts/` (zero external font CDNs):

| Token | Typeface | Weights | Permitted Usage |
|---|---|---|---|
| `--font-display` | **Newsreader** (modern optical-sized editorial serif) | `400`, `500` | Display H1 (`400`), section H2 (`400`), wordmark (`500`), list/company/dossier/essay-H2 titles (`500`), footer & drawer brand name (`500`). **Never** on buttons, inputs, form labels, or small UI metadata. |
| `--font-body` | **Public Sans** (USWDS technical sans-serif) | `400`, `500`, `600` | All body prose, lead copy, navigation links, buttons, form labels & inputs, dates, reading times, scope metrics, role titles, subheads, outcomes, Personal Interests, and UI chrome. |
| `--font-mono` | **JetBrains Mono** | `400`, `500` | **Strictly** `code`/`pre`/`kbd`, interactive `#tag` links, `/work/` architectural tags, `Technologies` stack chips, and SVG diagram labels. |

- **Measure & Leading (WCAG 1.4.8 AAA):** Long-form prose strictly capped at `65ch`, body line-height `1.62–1.74`, micro-copy line-height `>= 1.50`, minimum text size `13px` (`0.8125rem`).
- **Link affordances:** Every link carries an explicit `currentColor` underline (`>= 7.6:1` contrast) or directional arrow cue (`row-arrow` on editorial index titles); all `target="_blank"` links include an external-arrow icon + `(opens in new tab)` screen-reader text.

---

## 4. Imagery, Schematics & Print CV

- **Portrait (`assets/images/tk.jpeg`):** Full-colour 1:1 crop framed inside a clean `--bg-surface` border plate on screen; renders grayscale in `@media print` for crisp monochrome printing.
- **Employer & University logos:** Preserved in original brand colours inside crisp white `.logo-plate` containers (`amex_logo.png`, `bupa-logo.png`, `sussex_logo.jpg` square; `Thales_Logo.svg` in `.logo-plate--wide` so the wide wordmark remains legible).
- **Architectural schematics (`_includes/work-schematic.html`):** Full-width (`640×164`) adaptive SVG system boundary diagrams on `/work/` pairing with concrete NDA-safe architectural trade-offs and delivered outcomes.
- **Print CV (`_sass/_print.scss`):** Clean A4 layout with `.print-only` contact letterhead, auto-expanded `<details>` role bullets, and `break-after: avoid` on company headers without trapping multi-role employers across page boundaries.
