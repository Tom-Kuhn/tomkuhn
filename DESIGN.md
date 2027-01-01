# Design System — Formal Precision

> Authoritative visual, typographic, colour, and interaction specification for `tomkuhn.co.uk`.
> Grounded in `PRODUCT.md` and verified for **WCAG 2.2 Level AAA** across Light (default) and Dark modes.

---

## 1. Visual World & Architecture

**World:** *Formal Precision* — modern technical editorial built on alternating subtle cool surface bands, Obsidian (`#1C1D21`) ink/canvas anchoring, Architectural Cobalt accents, generous spacing, restrained architectural schematics, and strictly separated typography.

- **Spatial grouping over rule clutter:** Top-level page rhythm alternates full-bleed `--bg-canvas` (`#F8F9FB`) and `--bg-surface` (`#EFF2F6`) bands instead of stacking heavy dark divider lines. Hairline `1px` rules (`--border-subtle`) appear only between adjacent list items or sibling case studies, never under the last item in a list.
- **Frosted architectural chrome:** Sticky top navigation shares `--bg-surface` with the footer (using `95%` `color-mix` opacity + `backdrop-filter: blur(14px)` so scrolled text maintains `>= 7.5:1` AAA contrast, opaque fallback, `prefers-reduced-transparency: reduce` respect, and a restrained scrolled elevation shadow).
- **Breakpoints (consolidated to 3 tiers):** `44rem` (704px — desktop nav & 2-col layouts), `54rem` (864px — masthead & footer columns), `60rem` (960px — 4fr/8fr asymmetric editorial bands & sticky rails).

---

## 2. Colour System (Verified WCAG 2.2 AAA)

The site defaults to **Light Mode** (`<meta name="color-scheme" content="light">`) using **Obsidian (`#1C1D21`)** as primary ink on cool alabaster paper, and switches cleanly to **Obsidian Dark Mode (`#1C1D21` canvas)** via the persisted header toggle (keeping `<meta name="theme-color">` and `aria-pressed` synchronised).

### Light Mode (Default — Cool Alabaster + Obsidian Ink)

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--bg-canvas` | `#F8F9FB` | Primary page ground | — |
| `--bg-surface` | `#EFF2F6` | Alternating bands, header, footer, code/schematic surface | — |
| `--bg-elevated` | `#FFFFFF` | Inputs, hover button fills (logo plates explicitly use `#FFFFFF` in both themes) | — |
| `--ink-primary` | `#1C1D21` | Obsidian — display headings, primary copy | **15.98:1** on canvas · **15.00:1** on surface |
| `--ink-secondary` | `#383C47` | Supporting narrative prose | **10.46:1** on canvas · **9.81:1** on surface |
| `--ink-muted` | `#474C59` | Dates, reading time, captions, metadata labels | **8.15:1** on canvas · **7.65:1** on surface |
| `--accent` | `#134287` | Architectural Cobalt — links, underlines, active bars, primary CTAs | **9.24:1** on canvas · **8.67:1** on surface · **8.33:1** on subtle |
| `--accent-hover` | `#0D2F63` | Pressed / hover accent ink | **12.43:1** on canvas · **11.20:1** on subtle |
| `--accent-subtle` | `#E6EEF9` | Soft cobalt highlight / selection wash | **8.33:1** with `--accent` · **11.20:1** with `--accent-hover` |
| `--accent-ink` | `#FFFFFF` | Text on solid `--accent` primary buttons | **9.74:1** on `--accent` |
| `--border-subtle` | `#D4DAE3` | Non-interactive list/band hairlines | — |
| `--border-strong` | `#5A6170` | Interactive inputs, pager cards, buttons | **6.22:1** on white · **5.90:1** on canvas |
| `--error` | `#8E1722` | Validation errors (always paired with icon + text) | **8.68:1** on canvas · **8.21:1** on error-bg |
| `--error-bg` | `#FBF0F2` | Validation error summary surface | — |
| `--focus-ring` | `#134287` | `:focus-visible` 3px outline with 3px offset | **9.24:1** on canvas |

### Dark Mode (Obsidian `#1C1D21` + Luminous Cobalt)

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--bg-canvas` | `#1C1D21` | Obsidian primary page ground | — |
| `--bg-surface` | `#23252B` | Alternating bands, header, footer, code/schematic surface | — |
| `--bg-elevated` | `#2A2D35` | Inputs, hover button fills, modals | — |
| `--ink-primary` | `#F4F6FA` | Display headings, primary copy | **15.56:1** on canvas · **14.16:1** on surface |
| `--ink-secondary` | `#D0D6E2` | Narrative prose | **11.55:1** on canvas · **10.50:1** on surface |
| `--ink-muted` | `#BAC3D1` | Metadata, dates, captions | **9.47:1** on canvas · **8.62:1** on surface · **7.75:1** on elevated |
| `--accent` | `#9CC4FF` | Luminous Cobalt — links, active bars, primary CTAs | **9.42:1** on canvas · **8.57:1** on surface · **7.71:1** on elevated |
| `--accent-hover` | `#BDDAFF` | Hover highlight ink | **11.74:1** on canvas |
| `--accent-subtle` | `#1E2D45` | Deep cobalt tint wash | **7.75:1** with `--accent` · **9.65:1** with `--accent-hover` |
| `--accent-ink` | `#101622` | Text on solid `--accent` primary buttons | **10.13:1** on `--accent` |
| `--border-subtle` | `#323640` | Non-interactive hairlines | — |
| `--border-strong` | `#939CAD` | Interactive boundaries | **4.98:1** on elevated · **6.09:1** on canvas |
| `--error` | `#FFA3AB` | Validation errors | **8.88:1** on canvas · **8.47:1** on error-bg |
| `--focus-ring` | `#9CC4FF` | `:focus-visible` 3px outline with 3px offset | **9.42:1** on canvas |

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

- **Portrait (`assets/images/tk.jpeg`):** Full-colour 1:1 crop framed inside a clean `--bg-surface` border plate across both screen and print.
- **Employer & University logos:** Preserved in original brand colours inside crisp `#FFFFFF` `.logo-plate` containers in both Light and Dark themes (`amex_logo.png`, `bupa-logo.png`, `sussex_logo.jpg` square; `Thales_Logo.svg` in `.logo-plate--wide` so the wide wordmark remains legible).
- **Interactive architectural schematics (`_includes/work-schematic.html`):** Full-width (`640×164`, horizontally scrollable on narrow phones) adaptive SVG system boundary diagrams on `/work/` over a subtle drafting dot-grid, with clickable `01`–`04` node inspectors and an `aria-live="polite"` architecture readout paired with concrete NDA-safe trade-offs and delivered outcomes.
- **Navigation, search & motion:** Sticky section jump bars (`44rem+`, static on smaller viewports) with scroll-spy on `/` and `/work/`; native `<dialog>` `Cmd/Ctrl+K` Command Palette (`role="combobox"` + `role="listbox"` + `aria-activedescendant`); essay `2px` scroll-driven reading progress hairline and `"On this page"` TOC spy; WAAPI smooth role accordion (only the most recent American Express Staff Engineer role open on load, with `#role-*` hash auto-expansion); `200ms` Moon↔Sun theme swap with colour cross-fade; all motion honours `prefers-reduced-motion: reduce`.
- **Print CV (`_sass/_print.scss`):** Compact 2-page A4 executive layout with `.print-only` contact letterhead, full-colour portrait, light-token reset (so printing from Dark Mode stays crisp), auto-expanded `<details>` role bullets, and `break-after: avoid` on company headers without trapping multi-role employers across page boundaries.
