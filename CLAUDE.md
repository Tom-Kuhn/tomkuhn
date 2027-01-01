# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Install dependencies**: `bundle install`
- **Serve site locally**: `bundle exec jekyll serve` (with auto-rebuild)
- **Build site (production)**: `JEKYLL_ENV=production bundle exec jekyll build`

## Project Structure

This is a custom Jekyll 4.4 static site deployed to GitHub Pages (`https://tomkuhn.co.uk`):

- `_config.yml` — Site configuration (title, tagline, email, Twitter/social metadata, compressed Sass, plugins)
- `_data/profile.yml` — First-person bio, career history, education, and capabilities powering `/` and `/search/`
- `_data/work.yml` — Selected Work architectural case studies (with trade-offs and schematics) powering `/work/`, `/` preview, and `/search/`
- `_posts/` — Technical essays in `YEAR-MONTH-DAY-title.md` format (`/writing/:title/`)
- `_layouts/` & `_includes/` — Shared architectural templates, frosted top header (`header.html`), `Cmd/Ctrl+K` Command Palette (`command-palette.html`), unified JSON-LD `@graph` (`schema.html`), bespoke SEO tags (`head.html`), and interactive SVG schematics (`work-schematic.html`)
- `_sass/` & `assets/css/main.scss` — Modular bespoke compressed SCSS (Formal Precision WCAG 2.2 AAA system, 2-page A4 `@media print` CV)
- `assets/fonts/` — Self-hosted SIL OFL variable WOFF2 fonts (`Newsreader`, `Public Sans`, `JetBrains Mono`)
- `assets/js/main.js` — Theme toggle, mobile drawer, Command Palette, client-side search, WAAPI role disclosures, sticky jump-bar & TOC scroll-spy, blueprint node inspector, and progressive contact validation
- `sitemap.xml`, `robots.txt`, `llms.txt`, `favicon.ico` — Root SEO, GEO, and browser metadata assets
- `README.md`, `PRODUCT.md`, `DESIGN.md`, `BRAND_STYLE_GUIDE.md`, `AUDIT_PROMPT.md` — Project documentation and reusable sitewide audit prompt (excluded from `_site/`)
- `_site/` — Generated output directory (ignored in git)

## Key Architecture

- **Theme**: Custom zero-CDN architecture (no Minima, Tailwind CDN, UIKit, Font Awesome, Google Fonts CDN, or jsDelivr Lunr)
- **Plugins**: `jekyll-feed`, `jekyll-archives`
- **Design & Product Docs**: `PRODUCT.md`, `DESIGN.md`, and `BRAND_STYLE_GUIDE.md` — all frontend changes must conform to the Formal Precision WCAG 2.2 AAA system.

## Agent Hooks

This project has a suite of specialist agents in `.claude/agents/`. Follow these invocation rules precisely. Do not skip automatic hooks even for small changes.

### Automatic — invoke immediately after completing the triggering work, without being asked

| After you finish… | Invoke | Purpose |
|---|---|---|
| Any edit to a file in `_posts/` | `copy-editor` | Grammar, tone, and voice consistency before publish |
| Any edit to `_layouts/`, `_includes/`, or a root `*.html` page | `accessibility-reviewer` | Prevent WCAG regressions in modified markup |
| Any edit to `_layouts/`, `_includes/`, a root `*.html` page, or `assets/` | `brand-guardian` | Verify compliance with `BRAND_STYLE_GUIDE.md` |
| User asks about deploying, committing, or going live | `site-deployability-validator` | Catch build failures and broken links before they ship |

### On-demand — invoke proactively when the context clearly matches, without waiting to be asked

| When the user… | Invoke | Purpose |
|---|---|---|
| Makes a layout, navigation, or information architecture decision | `ux-consultant` | Evaluate from visitor perspective before building |
| Asks to build or modify a frontend component or page | `frontend-profile-dev` | Delegate all HTML/CSS/JS implementation work |
| Mentions SEO, meta tags, search rankings, or Google indexing | `seo-auditor` | Targeted SEO analysis and recommendations |
| Says a post is finished, ready to review, or ready to publish | `post-publisher` | Full pre-publish quality gate — copy, SEO, a11y, hygiene |
| Asks what to write next, wants content ideas, or is planning posts | `content-strategist` | Post ideas aligned with Principal Engineer positioning |
| Mentions slow load times, performance, or Lighthouse scores | `performance-auditor` | Frontend performance review against Core Web Vitals |
