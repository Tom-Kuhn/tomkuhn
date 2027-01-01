# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Engineering VPs, Engineering Directors, Hiring Managers, Staff/Principal Engineer peers, and senior technical recruiters evaluating Tom Kuhn for Principal or Staff+ individual-contributor roles.
- **Secondary:** Software engineers, architects, and technical leaders reading Tom's essays on distributed systems, architectural governance, and technical leverage.

## Product Purpose

`tomkuhn.co.uk` is Tom Kuhn's personal professional storefront and technical publication. It exists to demonstrate Principal-level architectural depth, enterprise-scale systems judgment, and engineering leadership through verifiable career evidence and focused technical writing — positioning Tom as a credible, high-trust senior hire without overt job-seeking banners.

Success means a time-constrained hiring leader can grasp Tom's scope, seniority, and concrete impact within the first viewport, inspect real architectural case studies without hitting placeholders, read technical writing in a calm editorial setting, print or save a clean CV directly from the profile, and reach Tom via direct channels or the contact form.

## Positioning

Over 20 years of progression from regulated embedded communications engineering (Thales) and enterprise healthcare systems (Bupa Global) to 11+ years at American Express — currently operating as Staff Engineer across Travel & Lounge Services (influencing 250+ engineers across 20+ teams, architecting a Travel mobile platform driving >20% of bookings, institutionalising architectural governance, and leading one of American Express' earliest globally deployed LLM operational platforms for 5,400+ travel counsellors). The site conveys calm, technical authority through evidence and precision rather than marketing claims.

## Operating Context

- **Stack:** Jekyll 4.4 static site built via GitHub Actions (`.github/workflows/jekyll.yml`) and hosted on GitHub Pages at `https://tomkuhn.co.uk`.
- **Content sources:** Structured career data in `_data/profile.yml`, real impact case studies in `_data/work.yml`, and Markdown articles in `_posts/` served under `/writing/:title/`.
- **Integrations:** Formspree contact form (`mzdkkoqy`), `jekyll-feed` (RSS/Atom), `jekyll-seo-tag`, `jekyll-archives` (tag archives), `jekyll-sitemap`, and Lunr.js client-side search on `/search/`.
- **Evaluation scenarios:** Visited on desktop laptops during hiring review and candidate shortlisting, shared via LinkedIn/Slack link previews (`og:image`), read on phones during commutes, and printed/saved as PDF when circulated internally.

## Capabilities and Constraints

- **Preserve Jekyll 4 + GitHub Pages compatibility:** No Node build pipeline required in GitHub Actions; standard Jekyll Sass compilation only.
- **Zero runtime CSS framework bloat:** No Tailwind Play CDN, no UIKit 3, no Font Awesome CDN. Bespoke SCSS, inline SVGs, and self-hosted variable WOFF2 fonts only.
- **Preserve URL equity:** Keep `/`, `/work/`, `/writing/`, `/writing/:title/`, `/tag/:name/`, `/contact/`, `/search/`, and `/404.html` intact.
- **Maintain legal/professional boundary:** Retain the footer employer disclaimer (*"The views expressed on this site are my own personal opinions and do not necessarily reflect those of my employer."*) and keep hiring posture quietly authority-first (no "Open to Work" banners).
- **SEO accuracy:** Standardise X/Twitter metadata on `@Tom_Kuhn`, exclude `noindex` pages (`/search/`, `/404.html`, `/tag/**`) cleanly from indexing/sitemap intent, provide custom `og:image`, and emit accurate JSON-LD (`Person`, `ProfilePage`, `BlogPosting`, `BreadcrumbList`).
- **Print-ready CV:** Include a dedicated `@media print` stylesheet so the profile prints as a clean executive CV.

## Brand Commitments

- **Name & domain:** Tom Kuhn (`tomkuhn.co.uk`, `tom@tomkuhn.co.uk`).
- **Identity world:** *Formal Precision* — monochrome architectural editorial anchored by Deep Signal Pine, high-craft typography, and disciplined structural grids (retiring the legacy Playfair/Inter/Slate-blue brand guide).
- **Voice:** First person ("I"), concise, active, grounded, calm, free of buzzwords and exaggeration.
- **Imagery:** Retain `assets/images/tk.jpeg` styled with a refined monochrome high-contrast editorial crop. Keep employer and university logos (`amex_logo.png`, `Bupa logo 2022.png`, `Thales_Logo.svg`, `sussex_logo.jpg`) in their original brand colours inside crisp uniform logo plates.

## Evidence on Hand

- `_data/profile.yml`: Complete verified career history (American Express 2014–present, Bupa Global 2011–2014, Thales 2006–2011), Sussex University BA Artificial Intelligence (First Class with Honours), core expertise, technical expertise, technologies, and personal interests.
- `_posts/2026-02-10-designing-for-failure.md`, `_posts/2026-03-01-why-i-still-write-code.md`, `_posts/2026-03-20-on-leverage.md`: Three authentic long-form essays.
- `assets/images/`: Portrait (`tk.jpeg`), company/university logos, and favicons.
- **Strict anti-fabrication rule:** All `/work/` case studies are derived exclusively from verified achievements in `_data/profile.yml` using the same public employer level. Never invent client testimonials, conference talks, external URLs, or unverified metrics.

## Product Principles

1. **Evidence over rhetoric:** Lead with verifiable scope, systems shipped, and technical writing — never generic self-praise or invented stats.
2. **Typography carries the page:** Scale, spacing, measure, and structural rules establish hierarchy without decorative cards, badges, or visual noise.
3. **Consistent architecture everywhere:** Every route shares identical navigation, typography tokens, focus rings, theme support, and footer structure.
4. **Fast, resilient web platform first:** Semantic HTML5, native disclosures and dialogs, self-hosted fonts, minimal progressive JS, and strong Core Web Vitals.
5. **Accessibility as craft floor:** WCAG 2.2 AAA is non-negotiable across colour contrast, touch targets, keyboard navigation, and reading ergonomics.

## Accessibility & Inclusion

- **Target standard:** WCAG 2.2 Level AAA across every page in both Light and Dark themes.
- **Contrast:** ≥ 7:1 for all normal text (including muted metadata and links), ≥ 4.5:1 for large text, ≥ 3:1 (targeting ≥ 4.9:1) for interactive borders, icons, and focus indicators.
- **Interaction:** ≥ 44×44px target sizes (SC 2.5.5), native HTML controls, enhanced `:focus-visible` outlines, logical heading outlines, skip link to main content, Forced Colors Mode (`forced-colors: active`), and full `prefers-reduced-motion` compliance.
