# Brand Style Guide — Tom Kuhn

> **Status:** Updated to the **Formal Precision** WCAG 2.2 AAA identity system (replacing the legacy Playfair/Inter/Slate-blue draft).
> All templates, stylesheets, copy, and assets in this repository must conform to this guide and `DESIGN.md`.

---

## 1. Brand Identity

| Field | Value |
|---|---|
| Name | Tom Kuhn |
| Positioning | Staff Engineer · Systems Architect |
| Domain | `https://tomkuhn.co.uk` |
| Brand Values | Precision, architectural authority, quiet clarity, craftsmanship, accessibility |
| Visual World | **Formal Precision** — monochrome architectural editorial anchored by Deep Signal Pine |

---

## 2. Colour Palette (WCAG 2.2 AAA Verified)

Every text/background combination on this site must meet or exceed **WCAG 2.2 Level AAA (7:1 normal text, 4.5:1 large text)** and **≥ 3:1 non-text contrast** for interactive boundaries, icons, and focus indicators in both Light and Dark themes.

### Light Mode (Default)

```css
:root {
  --bg-canvas:     #FAFBF9; /* Archival stone-white ground */
  --bg-surface:    #F1F3EF; /* Secondary mineral surface / code blocks */
  --bg-elevated:   #FFFFFF; /* Inputs, logo plates */

  --ink-primary:   #111312; /* Graphite ink — 17.97:1 on canvas */
  --ink-secondary: #353D39; /* Narrative prose — 10.77:1 on canvas */
  --ink-muted:     #444E49; /* Metadata, dates, captions — 8.32:1 on canvas */

  --accent:        #0A4F3C; /* Deep Signal Pine — 9.21:1 on canvas */
  --accent-hover:  #063629; /* Deepest pine — 12.91:1 on canvas */
  --accent-subtle: #E4EFEA; /* Soft pine wash */
  --accent-ink:    #FFFFFF; /* On solid --accent — 9.56:1 */

  --border-subtle: #D4D9D5; /* Architectural hairline dividers */
  --border-strong: #59635D; /* Interactive control borders — 6.01:1 */
  --border-ink:    #111312; /* Structural anchor rules */

  --error:         #8C161D; /* Validation error ink — 9.00:1 */
  --error-bg:      #FBF0F1;
  --focus-ring:    #0A4F3C; /* 3px solid outline, 3px offset */
}
```

### Dark Mode (Obsidian Pine)

```css
/* Applied via prefers-color-scheme: dark or explicit <meta name="color-scheme" content="dark"> */
:root {
  --bg-canvas:     #0D100F; /* Deep ink-pine ground */
  --bg-surface:    #151B18; /* Secondary dark surface */
  --bg-elevated:   #1C2420; /* Inputs, code blocks, modals */

  --ink-primary:   #F5F7F5; /* Archival chalk — 17.76:1 on canvas */
  --ink-secondary: #CCD6D1; /* Narrative prose — 12.85:1 on canvas */
  --ink-muted:     #AEBCB5; /* Metadata, dates — 9.71:1 on canvas */

  --accent:        #7ADBB9; /* Luminous Mineral Pine — 11.53:1 on canvas */
  --accent-hover:  #A1EBD1; /* Brighter pine highlight — 13.95:1 on canvas */
  --accent-subtle: #142B23; /* Deep pine wash */
  --accent-ink:    #0A1410; /* On solid --accent — 11.30:1 */

  --border-subtle: #28332E; /* Architectural hairline dividers */
  --border-strong: #84948C; /* Interactive borders — 4.99:1 on elevated */
  --border-ink:    #E6ECE8; /* Structural anchor rules */

  --error:         #FF9DA3; /* Validation error ink — 9.66:1 */
  --error-bg:      #2B1416;
  --focus-ring:    #7ADBB9;
}
```

### Colour Rules

- Use **Graphite Ink on Stone-White** (Light) and **Archival Chalk on Obsidian Pine** (Dark) for 90%+ of every layout.
- Reserve **Deep Signal Pine / Mineral Pine** strictly for interactive links, active navigation indicators, primary actions, focus rings, and deliberate architectural markers.
- Never convey state, links, or active navigation by colour alone: pair with underlines, structural bars, icons, or text labels.
- No gradients, neon accents, purple tints, glow halos, or low-contrast grey text.

---

## 3. Typography

Self-hosted variable WOFF2 fonts live in `assets/fonts/` (SIL Open Font License 1.1):

```css
:root {
  --font-display: 'Familjen Grotesk', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-serif:   'Source Serif 4', Georgia, 'Times New Roman', serif;
  --font-mono:    'JetBrains Mono', ui-monospace, 'Cascadia Code', Consolas, monospace;
}
```

### Typographic Rules

- **Bold architectural display:** `H1` uses `Familjen Grotesk` at `font-weight: 700` with tight tracking (`-0.03em` to `-0.035em`), tight leading (`1.04–1.08`), and `text-wrap: balance`.
- **Editorial reading comfort:** Long-form writing and case study essays use `Source Serif 4` at `1.125rem` (`18px`), `line-height: 1.72`, capped at `66ch` line length (WCAG AAA SC 1.4.8).
- **Honest monospace:** Use `JetBrains Mono` strictly for code, technical identifiers, ISO/tabular dates, and numerical metrics (`font-variant-numeric: tabular-nums`) — never for decorative eyebrow labels.
- **No tiny text:** Minimum font size across the entire site is `0.8125rem` (`13px`).
- **Sentence case:** Use natural sentence case for all headings and navigation labels.

---

## 4. Wordmark, Portrait & Third-Party Logos

- **Wordmark:** Pure typographic wordmark (`Tom Kuhn`) set in `Familjen Grotesk` `700` with tight tracking and a subtle structural pine rule/square register mark — no circular monogram avatar badge.
- **Portrait (`assets/images/tk.jpeg`):** Styled as a crisp monochrome high-contrast editorial portrait (`grayscale(100%) contrast(1.08)`), square or 4:5 frame, sharp `2px` corners, framed within a `1px` architectural hairline border.
- **Company & University Logos:** Always display American Express, Bupa Global, Thales, and University of Sussex logos in their **original brand colours** inside uniform white square/rectangular plates (`background: #FFFFFF; border: 1px solid var(--border-subtle);`) so they stay legible in both Light and Dark themes.

---

## 5. Tone of Voice

- Write in first person ("I", not "we").
- Direct, specific, grounded in real engineering outcomes and trade-offs.
- Prefer short, clear sentences in active voice; avoid corporate filler, hype, and unverified metrics.
- Retain the employer disclaimer in the site footer on every page.

---

## 6. Layout, Components & Accessibility Floor

- **Single unified chrome:** Top architectural header + footer across every page; never reintroduce a collapsible sidebar or third-party CSS CDN (no Tailwind Play CDN, UIKit, or Font Awesome).
- **Architectural rules over cards:** Separate entries using crisp `1px` hairline rules and grid columns instead of rounded drop-shadow cards or tag pill clouds.
- **Touch targets:** All interactive controls (nav links, buttons, toggles, form inputs, disclosure rows) enforce `min-block-size: 44px` (48px on form inputs) per WCAG 2.2 AAA SC 2.5.5.
- **Native HTML first:** `<details>`/`<summary>` for career role disclosures, `<dialog>` for mobile navigation, `<search>` landmark for search, `<form>` with explicit `<label for>` and `aria-describedby` validation.
- **Forced Colors & Motion:** Support `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)` everywhere.
