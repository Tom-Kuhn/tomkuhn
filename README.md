# tomkuhn.co.uk

Personal website and technical publication for Tom Kuhn — Staff Engineer & Systems Architect.

## Architecture & Stack

- **[Jekyll](https://jekyllrb.com/) 4.4** — static site generator on Ruby 3.3+ (built and deployed to GitHub Pages via `.github/workflows/jekyll.yml`)
- **Zero external UI/JS/font CDNs** — compressed bespoke SCSS (`assets/css/main.scss` + `_sass/`), self-hosted SIL OFL variable WOFF2 fonts (`Newsreader`, `Public Sans`, `JetBrains Mono`), inline SVGs, and vanilla ES6 JavaScript (`assets/js/main.js`)
- **Design system (*Formal Precision*)** — WCAG 2.2 Level AAA verified Cool Alabaster Light Mode default (`#F8F9FB` / `#EFF2F6`, Obsidian `#1C1D21` ink, Architectural Cobalt `#134287`) with an explicit Obsidian Dark Mode toggle (`#1C1D21` canvas, Luminous Cobalt `#9CC4FF`)
- **Interactive capabilities** — `Cmd/Ctrl+K` native `<dialog>` Command Palette, zero-dependency full-text client-side search (`/search/`), sticky section jump bars on `/` and `/work/`, interactive architectural blueprint inspectors on `/work/`, WAAPI career role expand/collapse, essay scroll progress hairline + `"On this page"` TOC spy, progressive Formspree contact validation, and a compact 2-page A4 `@media print` CV

## Active Plugins

| Plugin | Purpose |
|---|---|
| [jekyll-feed](https://github.com/jekyll/jekyll-feed) | Auto-generates the Atom feed at `/feed.xml` |
| [jekyll-archives](https://github.com/jekyll/jekyll-archives) | Auto-generates tag archive pages at `/tag/:name/` |

SEO metadata, Open Graph/Twitter cards, unified JSON-LD `@graph` structured data, `sitemap.xml`, `robots.txt`, and `llms.txt` are authored directly in site templates rather than via third-party SEO/sitemap gems.

## Project Structure

```
tomkuhn/
├── _config.yml             # Site configuration, compressed Sass, active plugins
├── _data/
│   ├── profile.yml         # Career history, bio, education, capabilities, stack
│   └── work.yml            # Architectural case studies, trade-offs, schematics
├── _posts/                 # Technical essays (YYYY-MM-DD-title.md → /writing/:title/)
├── _layouts/
│   ├── default.html        # Base page shell (header, main, command palette, footer)
│   ├── post.html           # Long-form essay layout (reading progress, TOC, pager)
│   └── tag.html            # Tag archive layout (noindex, follow)
├── _includes/
│   ├── head.html           # <head> SEO/OG meta, font preloads, theme boot script
│   ├── header.html         # Frosted top navigation bar and native mobile drawer
│   ├── command-palette.html# Cmd/Ctrl+K native <dialog> quick navigation & search
│   ├── footer.html         # Site footer, direct channels, and employer disclaimer
│   ├── schema.html         # Unified JSON-LD @graph structured data
│   └── work-schematic.html # Adaptive interactive SVG system boundary diagrams
├── _sass/                  # Layered SCSS (_layers, _tokens, _fonts, _base, _layout, _components, _print)
├── assets/
│   ├── css/main.scss       # SCSS entry point (compiled compressed, no sourcemap)
│   ├── fonts/              # Self-hosted variable WOFF2 typefaces
│   ├── images/             # Portrait, employer/university logos, favicons, OG card
│   └── js/main.js          # Theme toggle, search, command palette, disclosures, scroll spy, blueprints
├── index.html              # Profile, Scope, Selected Work, Experience, Education, Capabilities
├── work.html               # Selected Work dossiers with interactive SVG blueprints
├── blog.html               # Writing index (/writing/)
├── contact.html            # Contact form (Formspree) and direct channels
├── search.html             # Zero-dependency full-text search (/search/)
├── 404.html                # Custom 404 page
├── sitemap.xml             # Custom XML sitemap
├── robots.txt              # Crawler policy
├── llms.txt                # Concise machine-readable site profile (GEO)
├── favicon.ico             # Root browser favicon
├── PRODUCT.md              # Product purpose, audience, and constraints
├── DESIGN.md               # Formal Precision design system and verified colour tokens
├── BRAND_STYLE_GUIDE.md    # Brand voice, typography, and asset rules
├── AUDIT_PROMPT.md         # Reusable sitewide audit and remediation prompt
├── CLAUDE.md               # Agent workspace guidance and conventions
├── Gemfile                 # Ruby gem dependencies
└── .github/workflows/
    └── jekyll.yml          # GitHub Actions build and Pages deploy workflow
```

## Prerequisites

- Ruby 3.3+
- Bundler (`gem install bundler`)

## Commands

| Command | Purpose |
|---|---|
| `bundle install` | Install Ruby and Jekyll dependencies |
| `bundle exec jekyll serve` | Start local development server at `http://localhost:4000` |
| `JEKYLL_ENV=production bundle exec jekyll build` | Build production output into `_site/` |

## Writing an Essay

Create a Markdown file in `_posts/` named `YYYY-MM-DD-title.md`:

```yaml
---
layout: post
title: "Essay title"
date: 2026-01-01
description: "A concise summary (<= 160 characters) for previews and SEO meta."
tags: [architecture, engineering]
---

Essay content here.
```

Tag archive pages are generated automatically at `/tag/:name/` by `jekyll-archives`. A post only appears on the Writing index, homepage, search index, and sitemap if it has at least one tag.

## Deployment

Pushing to `main` triggers [.github/workflows/jekyll.yml](.github/workflows/jekyll.yml), which builds with `JEKYLL_ENV=production bundle exec jekyll build` and deploys `_site/` to GitHub Pages.
