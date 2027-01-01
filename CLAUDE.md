# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

sbomify.com is the marketing and documentation website for Sbomify, a Software Bill of Materials (SBOM) management platform. It is a Hugo static site using Tailwind CSS, deployed to GitHub Pages via CI/CD.

## PageSpeed Performance Target

Achieving a perfect Google PageSpeed score (100/100) for both mobile and desktop is a critical goal. Every change must be evaluated for its performance impact. This means:

- Minimize and defer JavaScript; avoid adding JS unless absolutely necessary
- Markdown images are converted to WebP automatically (see "WebP images")
- Lazy-load all images and iframes (YouTube embeds already use lazy loading)
- Keep CSS minimal; Tailwind purges unused styles in production
- Avoid render-blocking resources; inline critical CSS where needed
- Optimize font loading (prefer system fonts or font-display: swap)
- Ensure all assets are properly compressed (Hugo `minifyOutput = true` handles HTML/JS/CSS)
- Keep LCP (Largest Contentful Paint), CLS (Cumulative Layout Shift), and INP (Interaction to Next Paint) within Google's "good" thresholds
- Test changes against PageSpeed Insights before merging

## Build & Development Commands

### Local Development

```bash
# Recommended: Docker Compose (runs D2 watcher, CSS watcher, and Hugo server)
docker-compose up
# Site available at http://localhost:4040

# Manual setup (requires Hugo, Bun, and D2 installed locally):
bun install
bun run watch:d2 &
bun run watch:css &
hugo server --environment development --buildFuture --buildDrafts --port 4040
```

### Build

```bash
bun run build:css          # Compile Tailwind CSS
bun run build:d2           # Compile D2 diagrams to SVG
hugo --minify --environment production   # Production build (outputs to public/)
```

### Linting

```bash
bun run lint               # Run all linters (markdown + D2)
bun run lint:markdown      # dprint check on all .md files
bun run lint:markdown:fix  # Auto-fix markdown formatting
bun run lint:d2            # Format D2 diagram files
```

## Architecture

**Static site generator:** Hugo with Go templating and goldmark Markdown.

**Styling:** Tailwind CSS 3.4 compiled via PostCSS. All styles (including former SCSS) are in `_assets/css/tailwind.css`. Output goes to `assets/css/styles.css`. That output is committed and is what a plain `hugo` / `hugo server` run uses, so any change to `_assets/css/` must be followed by `bun run build:css` and the regenerated `styles.css` committed with it (the deploy rebuilds it, local runs without the CSS watcher do not).

**Design tokens:** The brand (sbomify Brand Guidelines v2.0: Navy, White, Mist, Signal Orange, the semantic palette, Figtree and the system mono stack) lives in `_assets/css/tokens.css`, imported at the top of `tailwind.css` via `postcss-import`. It has two tiers: primitives (`--color-navy-80`, `--color-orange-700`, ...) and roles (`--color-ink`, `--color-canvas`, `--color-accent-strong`, ...). `tailwind.config.js` replaces Tailwind's default palette with these tokens, so `indigo-500`-style classes no longer exist; use the role names (`text-ink`, `text-ink-muted`, `bg-surface`, `border-line`, `bg-inverse`, `bg-accent-strong`) or a primitive scale (`navy-*`, `orange-*`). Never hard-code a hex in templates or CSS; component styles use `rgb(var(--color-*))`. `_d2/theme.d2` and `assets/css/native.css` (code highlighting) mirror the tokens, since D2 cannot read CSS variables.

Brand rules the tokens encode:

- Layouts are predominantly white with navy type. Dark sections use `bg-inverse` (white on navy).
- Signal Orange gets one moment per layout, normally the primary call to action (`btn-primary`). Section-level actions use `btn-navy` or `btn-secondary`.
- Type on orange is always white, on an Orange 700 fill (`bg-accent-strong`); orange text on white is `text-accent-strong`, never `text-accent`.
- Body text is `text-ink-muted` (Navy 80) or darker. `text-ink-subtle` (Navy 55, the app's `text-muted`) is for captions, eyebrows and meta on white; it is 4.2:1 on Mist Soft, so on `bg-surface` use `text-ink-muted` (the `.eyebrow` component does this automatically).
- Tokens shared with the app (sbomify/sbomify `tailwind.src.css`, `:root.light`) keep the app's values: Navy 55 `#6E7180`, Mist Soft `#EEF0F4`. Copy follows the app's rules too: "sbomify" is always lowercase, and the auth verbs are "Sign in" / "Sign up".
- Success/danger/warning/info signal status only, never decoration: full colour for the dot or border, `-tint` for the fill, navy type.
- Shared components in `tailwind.css`: `btn-primary`, `btn-navy`, `btn-secondary` (sizes `btn-md`, `btn-lg`), `link`, `eyebrow`, `eyebrow-chip`, `tag`, `card`, `hero`.

**Diagrams:** D2 source files in `_d2/` compile to SVG in both `assets/images/d2/` (image refs) and `layouts/partials/d2/` (inline SVG). All diagrams share a theme from `_d2/theme.d2`.

**Hugo features replacing former Jekyll plugins:**

- `layouts/_markup/render-image.html` with Hugo image processing for WebP conversion
- Hugo Pipes `| fingerprint` for asset cache busting
- `enableGitInfo = true` for git-based dates (`.Lastmod`, `.PublishDate`)
- Hugo's built-in minification, sitemap, and RSS generation

**Layouts** in `layouts/`: `_default/baseof.html` (base), `_default/single.html` (pages), `posts/single.html` (blog posts), `_default/about.html`, `_default/pricing.html`, `_default/integrations.html`, `authors/single.html`, `case-studies/single.html`, `research/list.html` and `research/single.html` (see "Research").

**Shortcodes** in `layouts/shortcodes/` (Markdown variants: see "Markdown Copies for AI Agents"): `video-embed`, `video-embed-native`, `d2`, `cta-ready`, `feature-card`, `artifact-card`, `check-list-item`, `impact-card`, `sbomified-badge`, `trust-center-pillars`, `trust-center-pillars-grid`, `trust-center-artifacts`, `compliance-block`, `research-chart`, `research-callout`.

**Data files** in `data/`: `authors.yml`, `advisors.yml`, `main.yml` (navigation/social links). Header megamenus are built from `main.yml` `nav` (an entry with an `id` opens a megamenu; its `feature` card is `layouts/partials/mega/feature-<name>.html`).

**Deployment:** GitHub Actions builds with Hugo + Bun, deploys to GitHub Pages. A nightly cron job rebuilds the site to publish future-dated posts. The deploy pipeline also generates an SBOM for JavaScript dependencies via the sbomify GitHub Action.

## Content Authoring

**Blog posts** go in `content/posts/` with the naming convention `YYYY-MM-DD-slug.md`. Required frontmatter: `title`, `description`, `keywords`, `author` (must match a key in `data/authors.yml`). Optional: `tldr` (for TL;DR blocks), `image` (social preview).

**Code blocks:** Fenced code renders through `layouts/_default/_markup/render-codeblock.html` with a header band (language plus a Copy button revealed by `assets/js/main.js`). Always give fences a language.

**WebP images:** Write `![description](/assets/images/blog/photo.jpg)` in Markdown. The image render hook serves a PNG or JPEG as WebP, adds width and height, and loads every image after the first lazily. Original images go in `assets/images/`.

**YouTube embeds:** Use `{{</* video-embed video_id="ID" title="Title" */>}}`. This uses `youtube-nocookie.com`, lazy loads, and includes VideoObject schema.

**D2 diagrams:** Preferred inline: `{{</* d2 "filename" */>}}` wrapped in a styled div. Alternative: `![alt](/assets/images/d2/filename.svg)`.

**Meta tags:** Set `description` and `keywords` in page frontmatter. They fall back to site-level values in `hugo.toml`.

**Table of contents:** Pages with at least five h2/h3 headings and 1000 words get an "On this page" list automatically (sticky sidebar at `xl`, collapsible block below). Set `toc: false` in frontmatter to turn it off. Logic is in `layouts/partials/toc-enabled.html` and `layouts/partials/toc.html`.

## Research (`/research/`)

Original analysis by sbomify insights, written to be cited and linked to. The index (`content/research/_index.md`, layout `layouts/research/list.html`) shows each series with a card per piece, ordered by `weight` then date. A piece (`layouts/research/single.html`, permalink `/research/:slug/`) is in the `.ins` look: a story hero with the headline numbers and byline, the analysis beside a sticky aside (about this research, about sbomify insights, a link to insights.sbomify.com), the rest of the series, then the dawn call to action. It closes with the methodology and a suggested citation (`layouts/partials/research/citation.html`), and carries `Report` structured data (`layouts/partials/head.html`).

- Front matter carries the structured parts: `title`, `description` (the summary), `date`, `data_to` (the data cut-off), `slug`, `weight`, `stats` (`value`, `label`; wrap a unit in `<em>` to set it in the lighter navy), `lede`, `key_findings`, `methodology` (`label`, `text`), `insights_links` (`label`, `url`: the "Explore the data" links into insights.sbomify.com) and `keywords`. The body holds the sections. Link the subjects a piece discusses (bug types, registries, products, the exploited list) to their insights.sbomify.com pages, once each.
- Shared text (series name and intro, author, About sbomify insights, contact address, data link) is in `data/research.yml`.
- Write it as research, not as a press release: no datelines, spokesperson quotes, embargo notes or "according to new analysis from…".
- Charts: `{{</* research-chart */>}}` with the chart spec as JSON inside (`title`, `subtitle`, `source`, then the type's fields, documented at the top of `assets/js/research-charts.js`). The shortcode renders the caption, an empty plot reserved at the chart's height and the data as a table, so the page reads without JavaScript and in its Markdown copy; `assets/js/research-charts.js`, loaded on research pages only, draws the SVG. A spec's `color` names a chart token (`--s1`…`--s8`, `--context`, `--navy`…) set on `.research-body`, never a hex; the series colours are `--color-chart-*` in `tokens.css`.
- **Chart images, automatic:** `bun run build:charts` (`scripts/build-research-charts.ts`) finds every `research-chart` in `content/`, draws it with the page's own chart code in a server-side DOM, frames it with the sbomify logo, series, title, subtitle, legend, source, page address and copyright (Figtree from `_assets/fonts/figtree-static`, OFL; colours from the tokens) and writes a 2400 px PNG to `assets/research-charts/<key>.png` (git-ignored build output; key = first 12 hex of the SHA-256 of the chart JSON). It only re-renders what changed. `layouts/partials/research/chart-image.html` publishes each PNG as `/research/<slug>/charts/<title words>.png`; the shortcode shows it as the no-JavaScript fallback and adds the **Download this graph** button, and the page lists every image in its `Report` structured data (`ImageObject` with credit and copyright), the image sitemap (`layouts/sitemap.xml`) and its Markdown copy. CI runs `build:charts` before Hugo (deploy and lint workflows), the dev server runs `watch:charts`, and a production build fails if a chart has no image. A new chart needs nothing extra.
- `{{</* research-callout title="…" */>}}Markdown{{</* /research-callout */>}}` for a boxed aside.
- The Markdown copies (`index.md`) add the stats, lede, findings, methodology, citation and About text from front matter (`layouts/partials/markdown/page.html`) and turn each chart into a table (`layouts/partials/markdown/shortcode.html`).

## CI/CD

- **Lint workflow** (`.github/workflows/lint.yml`): Triggers on PRs affecting `.md`, `.d2`, `Dockerfile`, `hugo.toml`, `layouts/`, `content/`, or `package.json`. Runs `bun run lint`, Hugo build, and lychee link checker.
- **Deploy workflow** (`.github/workflows/deploy.yml`): Triggers on push to `master` and nightly at 05:00 UTC. Builds D2, CSS, Hugo (production), and deploys to GitHub Pages.

## Key Conventions

- Main branch is `master`
- Permalink format: `/:year/:month/:day/:title/`
- Hugo config lives in `hugo.toml` (main) and `config/development/hugo.toml` (dev overrides)
- Hugo live-reloads automatically when content or templates change
- Output directory is `public/` (not `_site/`)

## Markdown Copies for AI Agents

Every page is also built as clean Markdown at `index.md` next to its `index.html` (`/cra/` → `/cra/index.md`, home → `/index.md`), for AI agents and the page tools. `/llms.txt` lists every page with a link to its Markdown, and `/llms-full.txt` is all of them in one file.

- `hugo.toml` adds the `markdown` output format to every page kind. A page that sets its own `outputs` in front matter (like `content/faq/_index.md`) must list `markdown` too.
- `layouts/partials/markdown/page.html` builds the whole copy (title, description, author and dates, TL;DR, content, and on list pages links to everything listed). `layouts/_default/single.markdown.md`, `list.markdown.md` and `layouts/home.markdown.md` only call it.
- `layouts/partials/markdown/body.html` is the content alone, also used by `llms-full.txt`. Markdown files keep their source with shortcodes rendered; raw HTML inside them goes through `markdown/inline-html.html` (fenced code is left alone). Pages written as `.html` go through `markdown/from-html.html`, which keeps headings, links, lists and tables and drops SVG icons, buttons and scripts. Root-relative links are made absolute.
- Shortcodes render their Markdown from `layouts/partials/markdown/shortcode.html`, through one-line `<name>.md` (index.md) and `<name>.txt` (llms-full.txt) templates. A D2 diagram becomes the SVG link plus its nodes and edges from `_d2/`. **A new shortcode used in Markdown content needs both files and a branch in that partial**; without them its HTML ends up in the Markdown.
- Narrated screencasts (`video-embed-native` on a `marketing-assets.sbomify.com/screencasts/` URL) carry their narration as text. `layouts/partials/video-transcript.html` fetches the `.vtt` published next to the video at build time and republishes it under `/screencasts/`, which gives the player a same-origin captions track, the page a Transcript block, the VideoObject its `transcript`, `duration` and `caption`, and the Markdown copies (`index.md`, `llms-full.txt`) the full transcript and a link to the subtitles.
- `<head>` links the copy with `<link rel="alternate" type="text/markdown">`. Articles (blog, guides, FAQ, compliance and the section pages) show `layouts/partials/agent-tools.html` above the TL;DR: Copy as Markdown, View as Markdown, Ask Claude, Ask ChatGPT. The copy button ships hidden and `assets/js/main.js` reveals it; clicks send `agent_tool_click` with `tool`.
- The copies repeat their page, so they must not compete with it in search. GitHub Pages cannot set headers, so Cloudflare does: a Transform Rule (modify response header) on `ends_with(http.request.uri.path, ".md")` sets `X-Robots-Tag: noindex`. They are not in the sitemap.
- Lychee skips `index.md` like `llms.txt`: code examples in them carry placeholder URLs.

## Tools (`/tools/`)

Free browser-side tools. The SBOM checker (`/tools/sbom-checker/`, `content/tools/sbom-checker.md`, layout `layouts/tools/sbom-checker.html`) is a TypeScript package in `_tools/sbom-checker/` with its own `package.json` and `bun.lock`; see its README.

- `bun run build:tools` compiles the schemas and bundles into `static/js/sbom-checker/` (content-hashed) and writes `data/sbom_checker.json`, which the layout reads for the script URLs. All three outputs are gitignored and built in CI before Hugo; without them the page renders a "not built" note.
- The script loads only on that page, as a module, and the upload form is plain HTML, so the page paints without it. Schema validators are separate chunks fetched for the uploaded version only.
- Its framework checks originated as ports of the sbomify platform's assessment plugins. Preserve finding IDs, but published standards take precedence over scoring parity; see `_tools/sbom-checker/STANDARDS.md`. `bun run test:tools` runs the type check and tests (the Lint workflow runs it on PRs).
- The report's classes (`checker-*`) live at the end of `_assets/css/tailwind.css`; `tailwind.config.js` scans `_tools/sbom-checker/src/**/*.ts` for utilities.
- The CBOM, HBOM and AIBOM validators (`/tools/cbom-checker/`, `/tools/hbom-checker/`, `/tools/aibom-checker/`) are the same layout and script, and are listed under Tools in the Resources megamenu. Their front matter `checker` block sets `kind` (rendered as `data-kind` on the root), the formats line, the example files and the closing call to action. For `cbom`/`hbom`/`aibom` the script runs schema validation plus one required-fields check (`src/frameworks/cbom.ts`, `hbom.ts`, `aibom.ts`; the AIBOM one covers CycloneDX and the SPDX 3 AI and Dataset profiles) instead of the SBOM frameworks, and skips the reference checks. Their events keep the `sbom_checker_` names with `tool: cbom_checker` / `hbom_checker` / `aibom_checker`, and their call to action uses `data-cta-location="<kind>_checker_results"`.

## Outbound Links (rel="nofollow")

Links to anything outside our own domains automatically get `rel="nofollow noopener noreferrer"`. Do not add it by hand. The policy lives in `[params.links]` in `hugo.toml` (`internalHosts`, `externalRel`, `externalTarget`); `sbomify.com` and its subdomains are internal.

Three pieces apply it:

- `layouts/_markup/render-link.html` — render hook for every Markdown link
- `layouts/partials/nofollow-links.html` — filter over rendered page content, covering hand-written `<a>` tags and `.html` content pages. Applied inside `layouts/partials/content.html`, which every layout already uses to render `.Content`, so no layout changes are needed
- `layouts/partials/link-attrs.html` — helper for links written in templates/shortcodes: `<a href="{{ $url }}"{{ partial "link-attrs.html" $url }}>`, or pass `(dict "url" $url "rel" "noopener noreferrer" "target" "_blank")` to keep baseline attributes for internal links

## Analytics & Cookie Consent

PostHog is consent-gated. It is analytics, not a strictly necessary cookie, so it may not run before the visitor opts in — until then the SDK is never even requested.

- `layouts/partials/posthog.html` (in `<head>`) loads nothing on its own. It exposes `window.sbomifyAnalytics` with `load()` (immediate), `loadDeferred()` (after window load + 2s, keeping PostHog off the critical path) and `forget()` (opt out and clear `ph_*` / `__ph*` cookies and local storage). It also installs a no-op `window.posthog` stub so page scripts that call `posthog.capture` (the pricing toggle) do not throw for anyone who declines.
- Conversion clicks are tracked by one delegated listener in `posthog.html`, not inline `onclick` handlers. Every click on a link to `app.sbomify.com/` (sign-up) or `app.sbomify.com/enterprise-contact/` (demo) sends `cta_click` with `intent` (`signup` / `demo` / `signin` / `other`), `location`, `label`, `destination` and `site_section`. Name a placement with `data-cta-location="..."` and optionally `data-cta-label`; links without them are still counted (location falls back to `header` / `footer` / `mobile_menu` / `in_content`). Sign-in shares the sign-up URL, so sign-in links must carry `data-cta-intent="signin"`. Do not add `onclick="posthog.capture(...)"` handlers.
- `layouts/partials/cookie-consent.html` (rendered after the footer in `baseof.html`) owns the banner and the decision. The choice lives in `localStorage` under `sbomify_cookie_consent` as `{status, version, date}` — recording a refusal must not itself need a cookie. Bump `VERSION` in that file when the purposes change and every visitor is asked again.
- The **Cookie settings** button in `layouts/partials/footer.html` re-opens the banner. It ships `hidden` and is revealed by the consent script, so it is not a dead control without JavaScript.
- `forget()` runs only on an explicit "Reject" click, never on plain page loads: PostHog's cookie is set on `.sbomify.com`, so sweeping it on every page view would keep resetting analytics state for `app.sbomify.com` too.
- Cookies and choices are documented in `content/privacy.md` under "Your Cookie Choices". Keep the two in step.
- The SBOM checker sends its own events through `_tools/sbom-checker/src/analytics.ts` (`track()`, a no-op until consent): `sbom_checker_input`, `_result` (format, version, schema status, per-framework `<id>_status`/`_pass`/`_fail`, `failed_elements`, `fixable_by_<step>`), `_refs_checked`, `_report_download`, `_link_click` (`kind` fix/guide/crosswalk/framework links, with `framework`, `element`, `step`), `_expand` and `_tile_click`, all with `tool: sbom_checker` and `site_section: tools`. They carry shape only, never file names, component names or URLs from the uploaded SBOM; `test/analytics.test.ts` enforces that. For the same reason the checker's root element has the `ph-no-capture` class (no autocapture, and `cta_click` only for links with `data-cta-location`) and session recording is off on `/tools/` pages. Its closing call to action uses `data-cta-location="sbom_checker_results"`, so those clicks are ordinary `cta_click` events.
