# Design System — Formal Precision

> Durable visual, typographic, and interaction specification for `tomkuhn.co.uk`.
> Grounded in `PRODUCT.md` and engineered for **WCAG 2.2 AAA** across Light and Dark modes.

---

## 1. Visual World & Direction

**World:** *Formal Precision* — inspired by Swiss architectural specifications, modern technical monographs (`makingsoftware.com`), and formal systems authority (`atalanta.tech`).

- **Thesis:** Treat a Staff/Principal Engineer's personal site like a tightly typeset engineering monograph and architectural dossier — where bold grotesque typography, exposed 1px structural rules, and measured whitespace do all the work.
- **What we explicitly refuse:**
  - Generic AI tropes: purple/neon accents, warm cream + terracotta editorial clichés, `Playfair Display` / `Inter` / `Space Grotesk` defaults, rounded card grids with drop shadows, tag pill clouds, tracked-caps eyebrow kickers above every heading, `01 / 02 / 03` decorative section numbering, gradient text, and dashboard-style collapsible left sidebars.
  - Low-contrast "aesthetic" grey text or decorative glassmorphism.
- **Cross-page consistency rule:** Every route (`/`, `/work/`, `/writing/`, `/writing/:title/`, `/tag/:name/`, `/contact/`, `/search/`, `/404.html`) shares one unified architectural top navigation bar, one typographic grid container (`max-inline-size: 72rem` / `1152px`), one vertical rhythm, one focus/interaction language, and one structured footer.

---

## 2. Colour System (Verified WCAG 2.2 AAA)

Light-first architectural stone-white canvas with a persisted AAA Obsidian Pine dark theme (`color-scheme: light dark`, zero-FOUC `<meta name="color-scheme">` override).

### Light Mode (Default)

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--bg-canvas` | `#FAFBF9` | Primary page ground | — |
| `--bg-surface` | `#F1F3EF` | Secondary band / alternating register / code bg | — |
| `--bg-elevated` | `#FFFFFF` | Form inputs, logo plates, elevated panels | — |
| `--ink-primary` | `#111312` | Display headings, primary body copy, strong rules | **17.97:1** on canvas · **16.71:1** on surface |
| `--ink-secondary` | `#353D39` | Supporting narrative prose, lead paragraphs | **10.77:1** on canvas · **10.01:1** on surface |
| `--ink-muted` | `#444E49` | Dates, reading time, captions, table labels | **8.32:1** on canvas · **7.73:1** on surface |
| `--accent` | `#0A4F3C` | Deep Signal Pine — links, active indicators, primary CTA | **9.21:1** on canvas · **8.56:1** on surface · **9.56:1** on white |
| `--accent-hover` | `#063629` | Pressed / hover accent ink | **12.91:1** on canvas · **11.38:1** on subtle |
| `--accent-subtle` | `#E4EFEA` | Tinted callout / active row wash | **11.38:1** with `--accent-hover` |
| `--accent-ink` | `#FFFFFF` | Text on solid `--accent` primary buttons | **9.56:1** on `--accent` |
| `--border-subtle` | `#D4D9D5` | Non-interactive architectural grid dividers | — |
| `--border-strong` | `#59635D` | Interactive input & button boundaries | **6.24:1** on white · **6.01:1** on canvas (≥ 3:1 WCAG 1.4.11) |
| `--border-ink` | `#111312` | Section anchor rules & structural headers | **17.97:1** |
| `--error` | `#8C161D` | Validation errors (always paired with icon + text) | **9.00:1** on canvas · **8.38:1** on error-bg |
| `--error-bg` | `#FBF0F1` | Validation summary surface | — |
| `--focus-ring` | `#0A4F3C` | `:focus-visible` 3px outline with 3px offset | **9.21:1** on canvas |

### Dark Mode (Obsidian Pine)

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--bg-canvas` | `#0D100F` | Primary page ground | — |
| `--bg-surface` | `#151B18` | Secondary band / alternating register | — |
| `--bg-elevated` | `#1C2420` | Form inputs, code blocks, dialog surface | — |
| `--ink-primary` | `#F5F7F5` | Display headings, primary body copy | **17.76:1** on canvas · **16.23:1** on surface · **14.75:1** on elevated |
| `--ink-secondary` | `#CCD6D1` | Supporting narrative prose | **12.85:1** on canvas · **11.74:1** on surface · **10.67:1** on elevated |
| `--ink-muted` | `#AEBCB5` | Dates, reading time, captions, metadata | **9.71:1** on canvas · **8.87:1** on surface · **8.06:1** on elevated |
| `--accent` | `#7ADBB9` | Luminous Mineral Pine — links, active rules, primary CTA | **11.53:1** on canvas · **10.53:1** on surface · **9.57:1** on elevated |
| `--accent-hover` | `#A1EBD1` | Hover / active highlight ink | **13.95:1** on canvas · **10.95:1** on subtle |
| `--accent-subtle` | `#142B23` | Tinted wash for callouts & selection | **10.95:1** with `--accent-hover` |
| `--accent-ink` | `#0A1410` | Text on solid `--accent` primary buttons | **11.30:1** on `--accent` |
| `--border-subtle` | `#28332E` | Non-interactive architectural grid dividers | — |
| `--border-strong` | `#84948C` | Interactive input & button boundaries | **4.99:1** on elevated · **6.01:1** on canvas (≥ 3:1 WCAG 1.4.11) |
| `--border-ink` | `#E6ECE8` | Section anchor rules | **15.8:1** |
| `--error` | `#FF9DA3` | Validation errors | **9.66:1** on canvas · **8.73:1** on error-bg |
| `--error-bg` | `#2B1416` | Validation summary surface | — |
| `--focus-ring` | `#7ADBB9` | `:focus-visible` 3px outline with 3px offset | **11.53:1** on canvas |

---

## 3. Typography System

All three typefaces are SIL OFL open-source variable fonts self-hosted as WOFF2 in `assets/fonts/` for zero third-party requests, optimal LCP, and deterministic cross-browser rendering.

| Voice | Stack | Weights | Usage |
|---|---|---|---|
| **Display & UI** (`--font-display`) | `'Familjen Grotesk', system-ui, -apple-system, 'Segoe UI', sans-serif` | `400–700` | Display H1s, section headings, navigation, tables, capability matrix, buttons, crisp metadata labels |
| **Editorial Prose** (`--font-serif`) | `'Source Serif 4', Georgia, 'Times New Roman', serif` | `400–600`, italic | Long-form articles (`/writing/:title/`), case study narrative paragraphs, pull-quotes, editorial bio |
| **Technical Mono** (`--font-mono`) | `'JetBrains Mono', ui-monospace, 'Cascadia Code', Consolas, monospace` | `400–500` | Code blocks, inline code, ISO/tabular dates, numerical scope figures, keyboard shortcut hints — never decorative eyebrows |

### Fluid Scale & Measure

- **Hero Display (`--text-display`)**: `clamp(2.75rem, 6vw, 4.75rem)` · weight `700` · line-height `1.04` · tracking `-0.035em` · `text-wrap: balance`
- **Page H1 (`--text-h1`)**: `clamp(2.25rem, 4.5vw, 3.5rem)` · weight `700` · line-height `1.08` · tracking `-0.03em` · `text-wrap: balance`
- **Section H2 (`--text-h2`)**: `clamp(1.625rem, 2.6vw, 2.125rem)` · weight `600` · line-height `1.18` · tracking `-0.02em`
- **Subsection H3 (`--text-h3`)**: `clamp(1.2rem, 1.6vw, 1.375rem)` · weight `600` · line-height `1.28` · tracking `-0.015em`
- **Lead Copy (`--text-lead`)**: `clamp(1.125rem, 1.4vw, 1.3125rem)` · line-height `1.6`
- **Body (`--text-body`)**: `1.0625rem` (`17px` UI / `1.125rem` `18px` editorial prose) · line-height `1.68` (WCAG AAA ≥ 1.5!)
- **Small / Meta (`--text-sm`)**: `0.9375rem` (`15px`) · line-height `1.5` · `font-variant-numeric: tabular-nums`
- **Micro / Table Header (`--text-xs`)**: `0.8125rem` (`13px`) · line-height `1.45` — no text below `13px` anywhere on the site.
- **Line Measure (WCAG 1.4.8 AAA):** Long-form reading columns strictly capped at `66ch` (well inside the 80-character AAA limit).

---

## 4. Layout Grid, Rhythm & Imagery

- **Outer container:** `max-inline-size: 72rem` (`1152px`), responsive horizontal gutters `clamp(1.25rem, 4vw, 3rem)`.
- **Asymmetric 12-column editorial grid:** On desktop (`>= 60rem` / `960px`), major sections use a deliberate `4fr / 8fr` (sidebar label column + structured content column) or `7fr / 5fr` (editorial thesis + portrait/authority plate) split separated by crisp `1px` rules (`--border-subtle`) and `2px` section anchors (`--border-ink`).
- **Spacing scale:** 4px base (`0.25rem` increments). More vertical space above headings than below them; major section bands carry `clamp(3.5rem, 7vw, 6rem)` block padding.
- **Portrait (`assets/images/tk.jpeg`):** Clean 4:5 or 1:1 editorial portrait frame with `filter: grayscale(100%) contrast(1.08) brightness(0.98)` inside a crisp `1px` bordered plate (`border-radius: 2px`) — integrating the coastal golden-hour photograph seamlessly into the monochrome architectural palette.
- **Employer & University logos:** Rendered in their **original brand colours** inside uniform crisp white plates (`background: #FFFFFF; border: 1px solid var(--border-subtle); padding: 0.375rem;`) so Amex, Bupa, Thales, and Sussex remain sharp and authentic in both Light and Dark themes.

---

## 5. Component & Interaction Grammar

- **Unified Top Navigation (`<header class="site-header">`):** Sticky minimal bar with bottom hairline, `Tom Kuhn` typographic wordmark (no boxed icon gimmick), 4 primary routes (`Profile`, `Work`, `Writing`, `Contact`) + icon-with-label `Search` link and persisted two-state AAA Theme Toggle. Current page marked with `aria-current="page"` via both Deep Signal Pine ink AND a 2px bottom structural bar (never colour alone). Mobile navigation uses a native modal `<dialog>` (`showModal()`) with explicit Close button, Escape handling, backdrop dismiss, and focus restoration.
- **Career Ledger (Native `<details>`/`<summary>`):** Each company entry pairs its colour logo plate, role dates in tabular monospace, narrative scope, and native `<details>` disclosures per role — searchable via browser Find-in-Page, smooth progressive slide via `interpolate-size: allow-keywords` under `prefers-reduced-motion: no-preference`, plus an accessible "Expand all / Collapse all" control for multi-role entries.
- **Editorial Index Lists (`/writing/`, `/work/`, `/search/`):** Ruled tabular rows with date/category metadata, bold display titles, concise summaries, and subtle underline/arrow affordances — replacing boxed SaaS cards.
- **Motion:** Cross-document `@view-transition { navigation: auto; }` gated by `prefers-reduced-motion: no-preference`, crisp 160ms compositor-safe hover/focus transitions, zero scroll-jacking, zero hidden-at-rest opacity traps.
- **Print CV (`@media print`):** Hides header chrome, theme toggle, search, and decorative controls; forces light archival ink on white; auto-opens all `<details>` experience entries; formats cleanly across A4/Letter pages with `break-inside: avoid` on roles.
