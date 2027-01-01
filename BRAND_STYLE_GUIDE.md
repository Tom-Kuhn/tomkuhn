# Brand Style Guide — Tom Kuhn

> Authoritative brand reference for `tomkuhn.co.uk` (synced with `PRODUCT.md` and `DESIGN.md`).
> All templates, stylesheets, copy, social cards, and assets must conform to this guide.

---

## 1. Brand Identity

| Field | Value |
|---|---|
| Name | Tom Kuhn |
| Tagline | Staff Engineer & Systems Architect |
| Domain | `https://tomkuhn.co.uk` |
| Brand Values | Technical precision, architectural authority, quiet clarity, craftsmanship, accessibility |
| Visual World | **Formal Precision** — light-first architectural editorial with Signal Pine (`#03573B` / `#7ADBB9`) and explicit dark mode |

---

## 2. Colour Tokens (WCAG 2.2 AAA Verified)

- **Light (Default):** Canvas `#FAFBF9`, Surface `#F1F3EF`, Elevated `#FFFFFF`, Primary Ink `#111312` (17.97:1), Secondary Ink `#353D39` (10.77:1), Muted Ink `#444E49` (8.32:1), **Signal Pine** `#03573B` (8.25:1 on canvas, 7.67:1 on surface, 7.64:1 on `#E4F3EC`), Hover `#023D29` (11.73:1), Strong Border `#59635D` (6.01:1), Error `#8C161D` (9.00:1).
- **Dark (Toggle):** Canvas `#0D100F`, Surface `#151B18`, Elevated `#1C2420`, Primary Ink `#F5F7F5` (17.76:1), Secondary Ink `#CCD6D1` (12.85:1), Muted Ink `#AEBCB5` (9.71:1), **Mineral Pine** `#7ADBB9` (11.53:1), Hover `#A1EBD1` (13.95:1), Subtle `#142B23`, Strong Border `#84948C` (6.01:1), Error `#FF9DA3` (9.66:1).
- **Rules:** Never convey links or states by colour alone; never place interactive controls on invisible hover backgrounds; keep gradients, drop shadows, and neon accents out of the palette.

---

## 3. Typography Rules

- **Display titles (`--font-display`):** `Newsreader` at lighter editorial weights (`400` for H1/H2, `500` for wordmark, titles, essay H2s). Never bold `700` serif, and never on buttons, form controls, or metadata.
- **Body & UI (`--font-body`):** `Public Sans` (`400` prose, `500` nav/labels, `600` buttons/subheads/scope figures).
- **Monospace (`--font-mono`):** `JetBrains Mono` strictly for code snippets, interactive `#tags`, architectural tags, Technologies stack, and diagram labels — never dates, dates metadata, or personal interests.
- **Dates:** UK editorial format consistently across all pages (`10 Feb 2026` in indexes, `10 February 2026` in essay headers).

---

## 4. Wordmark, Favicons, Portrait & Third-Party Logos

- **Wordmark:** Clean `Newsreader` `500` typographic wordmark (`Tom Kuhn`) with no decorative bar or avatar icon.
- **Favicons & OG Card:** Unified `TK` Newsreader monogram on `#0D100F` with `#03573B` top accent rule (`favicon.svg`, root `/favicon.ico`, PNG icons) and synced 1200×630 `og-image.png`.
- **Portrait (`assets/images/tk.jpeg`):** Full-colour 1:1 editorial crop inside a `--bg-surface` frame on screen; monochrome in `@media print`.
- **Employer & University logos:** Original brand colours inside white plates (`amex_logo.png`, `bupa-logo.png`, `sussex_logo.jpg`; `.logo-plate--wide` for `Thales_Logo.svg`).

---

## 5. Voice & Copy Standards

- First person (`"I"`), active voice, grounded in concrete systems decisions and verifiable outcomes.
- Sentence case for section headings and UI labels; consistent Title Case for formal role titles.
- Retain the employer disclaimer in the site footer on every page.
