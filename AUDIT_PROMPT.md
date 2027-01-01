# Reusable Sitewide Audit & Remediation Prompt (`tomkuhn.co.uk`)

> Copy everything below the divider into a fresh agent session whenever you want to audit and remediate design consistency, AI-tells, editorial prose, WCAG 2.2 AAA accessibility, SEO/GEO, performance, and Print CV fidelity.

---

Run a comprehensive, end-to-end audit of this Jekyll site (`tomkuhn.co.uk`) and resolve every verified issue. Do not guess from code alone — build the production site (`JEKYLL_ENV=production bundle exec jekyll build`) and verify every finding in a live headless browser.

### Project Context & Non-Negotiable Contracts
Read `PRODUCT.md`, `DESIGN.md`, `BRAND_STYLE_GUIDE.md`, and `CLAUDE.md` first. Preserve:
- **Visual identity:** *Formal Precision* — Cool Alabaster Light Mode default (`#F8F9FB` / `#EFF2F6`, Obsidian `#1C1D21` ink, Architectural Cobalt `#134287`) with explicit Obsidian Dark Mode toggle (`#1C1D21` / `#23252B` / `#2A2D35`, Luminous Cobalt `#9CC4FF`).
- **Strict 3-voice typography:** `Newsreader` (`400`–`500`) strictly for display titles/headings/wordmark; `Public Sans` for all body prose, buttons, forms, navigation, and metadata; `JetBrains Mono` strictly for code, tags, tech chips, and schematic labels.
- **Hard constraints:** Zero external UI/font/JS CDNs, Formspree ID `mzdkkoqy`, existing URLs (`/`, `/work/`, `/writing/`, `/writing/:title/`, `/tag/:name/`, `/contact/`, `/search/`, `/404.html`), footer employer disclaimer, full-colour portrait on screen & print, and 2-page A4 Print CV (`@media print`).
- **Anti-fabrication rule:** Never invent metrics, testimonials, talks, roles, or claims not backed by `_data/profile.yml` or `_data/work.yml`.

### Skills to Load and Apply
Load and follow the relevant instructions from these installed skills:
1. `unslop-anything` — run `scripts/detect.js` across `index.html work.html blog.html contact.html search.html 404.html _layouts _includes _sass assets/js --platform web --json`, audit against `reference/web.md` and `reference/tells.md`, and record/check wiring with `scripts/record.js`.
2. `impeccable` — audit against `reference/craft-floor.md`, `critique`, `polish`, `clarify`, and `harden`.
3. `accessibility-engineering` — enforce **WCAG 2.2 Level AAA** across both Light and Obsidian Dark modes.
4. `frontend-checklist-global`, `seo`, `performance-optimization`, `security-and-hardening`, `modern-web-guidance`, and `documentation-and-adrs`.
5. `doubt-driven-development` — finish with a fresh-context adversarial pass (e.g. a read-only subagent inspecting only the rendered output and diffs) so you do not grade your own fixes.

*(When running in Claude Code, also apply the repo-local specialist agents in `.claude/agents/` where relevant: `accessibility-reviewer`, `brand-guardian`, `copy-editor`, `seo-auditor`, `performance-auditor`, and `site-deployability-validator`.)*

### Required Audit Axes (Inspect Every Route: `/`, `/work/`, `/writing/`, an essay `/writing/*`, a tag `/tag/*`, `/contact/`, `/search/`, `/404.html`)

1. **Visual & Design-System Consistency**
   - Audit computed styles across all routes: `h1`/`h2`/`h3`/body font families, sizes, weights, line-heights, letter-spacing, section vertical padding, masthead gaps, border radii (must stay consistent), hover/focus/active states across nav bar, sub-nav, buttons, links, chips, and interactive blueprints.
   - Verify no double padding between adjacent bands, no trailing hairlines under last list items, no clipped sticky headings under `.site-header` or `.work-jump-bar`, and zero stray non-UTF8/NUL bytes or unused assets/CSS.

2. **AI-Tells & Anti-Slop Review**
   - Triage every `unslop-anything` detector hit in context (distinguishing verified CV metrics from real tells).
   - Check for generated-UI tropes: thick left accent stripes, decorative eyebrows/kickers, generic card grids, unmotivated motion, `transition: all`, hidden-at-rest reveals, or templated microcopy.

3. **Humanizer Editorial & Copy Audit**
   - Audit all UI copy, meta descriptions, `_data/profile.yml`, `_data/work.yml`, and page introductions for AI-writing patterns: buzzword clichés (*"at the intersection of"*, *"delve"*, *"seamlessly"*, *"robust"*, *"holistic"*, *"elevate"*, *"tapestry"*, *"cutting-edge"*, *"pragmatic"* / *"leverage"* overuse), em-dash clusters in short UI copy, passive or puffed-up phrasing, and duplicated sentences across sections.
   - Enforce consistent **UK English (`en-GB`)** spelling (`organisations`, `modernisation`, `judgement`, `counsellor`, `modelling`, `realise`), first-person active voice, and UK date formatting (`10 Feb 2026` in indexes / `10 February 2026` on essays).
   - **Rule for `_posts/*.md`:** Preserve the author's essay voice; flag any genuine typo or spelling inconsistency and show before/after copy before rewriting prose.

4. **WCAG 2.2 Level AAA Accessibility**
   - **Contrast:** Verify `>= 7.0:1` for all normal text (including hover, active, subtle washes, tags, placeholders, syntax tokens, and blueprint labels) and `>= 4.5:1` for large text, borders, and focus rings in both Light (`#F8F9FB`) and Obsidian Dark (`#1C1D21`).
   - **Targets & Reflow:** Verify `>= 44×44px` hit targets (SC 2.5.5), zero horizontal overflow at **320px** (SC 1.4.10) and **200% text zoom at 1280px** (SC 1.4.4), `<= 65ch` prose measure and `>= 1.5` line-height (SC 1.4.8).
   - **Semantics & Keyboard:** Single `<h1>` per page, zero skipped heading levels, unique `<nav>` landmark labels, working skip link, visible `:focus-visible` everywhere, `rel="noopener noreferrer"` + `(opens in new tab)` cues on all `target="_blank"` links, accessible `<dialog>` focus/Escape/backdrop handling (Mobile Drawer & `Cmd/Ctrl+K` Command Palette), `aria-live` updates on Search, Contact errors, and Blueprint node inspector, and `prefers-reduced-motion: reduce` + Forced Colors Mode compliance.

5. **Interactive Flows, SEO, Performance, Print & Doc Sync**
   - Verify live interactive flows: Light ↔ Obsidian Dark toggle (including dark-OS light-default Moon icon & `<meta name="theme-color">`), role expand/collapse (only most recent Amex Staff Engineer role open on load), `Cmd/Ctrl+K` Command Palette, `/search/?q=` URL state + `C#` encoding, `/work/` interactive blueprint nodes & sticky sub-nav, `/` sticky sub-nav scroll-spy, essay reading progress hairline & active TOC spy, and Contact form progressive error summary.
   - Verify SEO/GEO: single unified JSON-LD `@graph` on indexable pages, `noindex, follow` on `/tag/*`, `/search/`, `/404.html`, descriptions `<= 160` chars, synced `og-image.png` and favicons, valid `sitemap.xml` and `llms.txt`, `0` broken links/images/404s/console errors.
   - Verify production CSS compression (no `.map` shipped), `Gemfile` / `Gemfile.lock` sync, **2-page A4 Print CV PDF** (full-colour portrait, all roles expanded), and that `PRODUCT.md`, `DESIGN.md`, `BRAND_STYLE_GUIDE.md`, and `CLAUDE.md` match the shipped code.

### Workflow & Output Format
1. Run all automated checks and capture live screenshots at `1440px` (Light & Dark), `768px`, `375px`, and `320px` plus the A4 Print CV PDF.
2. Group verified findings by severity (`P0` blocker / `P1` high / `P2` polish) with exact file paths, selectors, and measurements.
3. Fix every verified issue cleanly in source, rebuild in production mode, re-run all automated and visual checks, and inspect the updated screenshots.
4. Report: (a) every finding fixed with clickable `file://` links, (b) any copy rewritten (showing before → after), (c) exact verification results, and (d) what could **not** be verified automatically (e.g., manual NVDA/VoiceOver screen-reader pass, live Formspree email delivery, production Lighthouse). Do **not** commit or push unless explicitly asked.
