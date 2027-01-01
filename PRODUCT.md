# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Engineering VPs, Engineering Directors, Hiring Managers, Staff/Principal Engineer peers, and senior technical recruiters evaluating Tom Kuhn for Principal or Staff+ individual-contributor roles.
- **Secondary:** Software engineers, architects, and technical leaders reading Tom's essays on distributed systems, architectural governance, and technical leverage.

## Product Purpose

`tomkuhn.co.uk` is Tom Kuhn's personal professional storefront and technical publication. It demonstrates Principal-level architectural depth, enterprise-scale systems judgement, and engineering leadership through verifiable career evidence, architectural trade-offs, and focused technical writing — positioning Tom as a high-trust senior IC hire without job-seeking banners.

## Positioning

Over 20 years of progression from regulated embedded communications engineering (Thales) and enterprise healthcare systems (Bupa Global) to 11+ years at American Express — currently operating as Staff Engineer across Travel & Lounge Services (influencing 250+ engineers across 20+ teams, architecting a Travel mobile platform driving >20% of bookings, institutionalising architectural governance, and leading one of American Express' earliest globally deployed LLM operational platforms for 5,400+ travel counsellors).

## Operating Context

- **Stack:** Jekyll 4.4 static site built via GitHub Actions (`.github/workflows/jekyll.yml`) and hosted on GitHub Pages at `https://tomkuhn.co.uk`.
- **Content sources:** Structured career data in `_data/profile.yml`, real impact case studies with architectural trade-offs in `_data/work.yml`, and Markdown essays in `_posts/` served under `/writing/:title/`.
- **Integrations:** Formspree contact form (`mzdkkoqy`), `jekyll-feed` (RSS/Atom), `jekyll-archives` (tag archives), custom `sitemap.xml`, `llms.txt`, unified JSON-LD `@graph`, zero-dependency client-side full-text search on `/search/`, and a `Cmd/Ctrl+K` Command Palette.

## Capabilities and Constraints

- **Zero external UI/JS CDNs:** No Tailwind Play CDN, UIKit, Font Awesome, Google Fonts CDN, or jsDelivr Lunr CDN. Compressed bespoke SCSS, inline SVGs, and self-hosted SIL OFL variable WOFF2 fonts only.
- **Preserve URL equity:** Keep `/`, `/work/`, `/writing/`, `/writing/:title/`, `/tag/:name/`, `/contact/`, `/search/`, and `/404.html` intact.
- **Maintain employer boundary:** Retain the footer employer disclaimer verbatim and keep hiring posture quietly authority-first.
- **SEO & GEO accuracy:** Single unified JSON-LD `@graph` per page, `@Tom_Kuhn` Twitter/X metadata, `noindex, follow` on `/tag/*`, `/search/`, and `/404.html`, synced 1200×630 `og:image`, clean `sitemap.xml`, and `llms.txt`.
- **Print-ready CV:** Dedicated `@media print` stylesheet with compact 2-page A4 pagination, full-colour portrait, and auto-expanded role disclosures.

## Brand Commitments

- **Name & domain:** Tom Kuhn (`tomkuhn.co.uk`, `tom@tomkuhn.co.uk`).
- **Identity world:** *Formal Precision* — light-first architectural editorial (with explicit Obsidian `#1C1D21` dark mode toggle), alternating cool alabaster and slate surface bands, Obsidian `#1C1D21` primary ink, Architectural Cobalt (`#134287` / `#9CC4FF`) accent, and strict three-voice typography (`Newsreader` display serif, `Public Sans` body/UI, `JetBrains Mono` code/tags).
- **Voice:** First person ("I"), concise, active, grounded, free of CV buzzwords and invented claims.
- **Imagery:** Full-colour portrait (`assets/images/tk.jpeg`) cleanly framed on both screen and `@media print`. Original brand colours preserved on employer and university logos (`amex_logo.png`, `bupa-logo.png`, `Thales_Logo.svg`, `sussex_logo.jpg`) inside white plates.

## Evidence on Hand

- `_data/profile.yml`: Complete verified career history, University of Sussex BA Artificial Intelligence (First Class with Honours), capabilities, and stack.
- `_data/work.yml`: Four architectural case studies with NDA-safe trade-offs and custom SVG system diagrams.
- `_posts/*.md`: Three long-form engineering essays.
- **Anti-fabrication rule:** Never invent testimonials, conference talks, external URLs, or unverified metrics.

## Accessibility & Inclusion

- **Target standard:** WCAG 2.2 Level AAA across every page in both Light and Dark themes.
- **Contrast:** ≥ 7.65:1 for all text/ground token pairs (including Architectural Cobalt / Luminous Cobalt on subtle surface washes and elevated surfaces, and ≥ 7.5:1 across frosted navigation chrome), ≥ 4.98:1 for interactive borders and focus rings, ≥ 3:1 (using `currentColor`) for link underlines.
- **Interaction:** ≥ 44×44px target sizes (SC 2.5.5), 320px reflow without horizontal overflow (SC 1.4.10), `<= 65ch` prose measure & `>= 1.55` line-height (SC 1.4.8), explicit new-tab cues (SC 3.2.5), progressive form validation with error summary, Forced Colors Mode, and `prefers-reduced-motion` / `prefers-reduced-transparency` compliance.
