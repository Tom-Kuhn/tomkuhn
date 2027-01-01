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
| Visual World | **Formal Precision** — light-first architectural editorial anchored by Obsidian (`#1C1D21`) and Architectural Cobalt (`#134287` / `#9CC4FF`) with explicit dark mode |

---

## 2. Colour Tokens (WCAG 2.2 AAA Verified)

- **Light (Default):** Canvas `#F8F9FB`, Surface `#EFF2F6`, Elevated `#FFFFFF`, Primary Ink **Obsidian** `#1C1D21` (15.98:1), Secondary Ink `#383C47` (10.46:1), Muted Ink `#474C59` (8.15:1), **Architectural Cobalt** `#134287` (9.24:1 on canvas, 8.67:1 on surface, 8.33:1 on `#E6EEF9`), Hover `#0D2F63` (12.43:1), Strong Border `#5A6170` (5.90:1), Error `#8E1722` (8.68:1).
- **Dark (Toggle):** Canvas **Obsidian** `#1C1D21`, Surface `#23252B`, Elevated `#2A2D35`, Primary Ink `#F4F6FA` (15.56:1), Secondary Ink `#D0D6E2` (11.55:1), Muted Ink `#BAC3D1` (9.47:1 on canvas, 8.62:1 on surface, 7.75:1 on elevated), **Luminous Cobalt** `#9CC4FF` (9.42:1 on canvas, 8.57:1 on surface, 7.71:1 on elevated), Hover `#BDDAFF` (11.74:1), Subtle `#1E2D45`, Strong Border `#939CAD` (6.09:1), Error `#FFA3AB` (8.88:1).
- **Rules:** Never convey links or states by colour alone; never place interactive controls on invisible hover backgrounds; keep gradients, neon accents, and decorative card drop shadows out of the palette (depth is restricted to a subtle scroll shadow on the sticky header and native `<dialog>` panels, and a subtle drafting dot-grid inside `/work/` schematics).

---

## 3. Typography Rules

- **Display titles (`--font-display`):** `Newsreader` at lighter editorial weights (`400` for H1/H2, `500` for wordmark, titles, essay H2s). Never bold `700` serif, and never on buttons, form controls, or metadata.
- **Body & UI (`--font-body`):** `Public Sans` (`400` prose, `500` nav/labels, `600` buttons/subheads/scope figures).
- **Monospace (`--font-mono`):** `JetBrains Mono` strictly for code snippets, interactive `#tags`, architectural tags, Technologies stack, and diagram labels — never dates, dates metadata, or personal interests.
- **Dates:** UK editorial format consistently across all pages (`10 Feb 2026` in indexes, `10 February 2026` in essay headers).

---

## 4. Wordmark, Favicons, Portrait & Third-Party Logos

- **Wordmark:** Clean `Newsreader` `500` typographic wordmark (`Tom Kuhn`) with no decorative bar or avatar icon.
- **Favicons & OG Card:** Unified `TK` serif monogram on Obsidian `#1C1D21` with `#9CC4FF` Luminous Cobalt top accent rule (`favicon.svg` uses classic serif fallback `Georgia, 'Times New Roman', serif` for zero external font dependency inside SVG; raster PNG icons, root `/favicon.ico`, and the 1200×630 `og-image.png` render self-hosted `Newsreader`).
- **Portrait (`assets/images/tk.jpeg`):** Full-colour 1:1 editorial crop inside a `--bg-surface` frame across both screen and `@media print`.
- **Employer & University logos:** Original brand colours inside white plates (`amex_logo.png`, `bupa-logo.png`, `sussex_logo.jpg`; `.logo-plate--wide` for `Thales_Logo.svg`).

---

## 5. Voice & Copy Standards

- First person (`"I"`), active voice, grounded in concrete systems decisions and verifiable outcomes.
- Sentence case for section headings and UI labels; consistent Title Case for formal role titles.
- Retain the employer disclaimer in the site footer on every page.
