# Space Works Design System: agent guide

Brand, tokens, motion, components and the uniform product rules for every Space Works product. The site in `site/`
(Astro Starlight) is served only by Cloudflare Workers Static Assets at https://system.spaceworkslabs.tech (decision
DS-11; there is no GitHub Pages copy). `CLAUDE.md` is an exact copy of this file.

## Commands (from `site/` unless noted)
- Setup: `npm ci`
- Build and every check: `npm run build` (kit sync, token check, links, `/sitemap.xml`, publication, integration,
  SEO and encoding checks; fails on any finding)
- Preview on the local Cloudflare runtime: `npm run preview` (http://localhost:8787)
- Deploy: `npm run deploy`, then `npm run indexnow` (CI does both on a push to `main`:
  `.github/workflows/deploy-cloudflare.yml`)
- From the repository root: `node scripts/check-previews.mjs`, `node examples/web/check-docs.mjs`, and after a build
  `node scripts/check-site-qa.mjs` (every page at 390/768/1280/1680, light and dark)
- Browser-based scripts default to Windows Edge; set `EDGE_PATH` to any Chromium executable elsewhere (also used by
  `brand/guidelines-v2/build.mjs`)

## Rules
- The site address lives only in `site/scripts/site-base.mjs`; never hard-code it or a base path elsewhere.
- Rule changes are additive and dated beside the old passage, with an entry in `docs/current-rules.md` (rule 395);
  decisions go in `docs/decisions.md` with their reason.
- Every release raises `VERSION`, `site/package.json` and adds a `docs/whats-new-v<version>.md` (published through
  `site/scripts/publication-map.mjs`) and a README changelog entry.
- Colours only from `tokens/`; British English; "Space Works" in prose.
- Pin new dependencies to releases at least 7 days old.
- Languages (decision DS-14): English at the root plus es, pt, fr, de, it, ja, zh, hi, id, ml, listed once in
  `site/scripts/locales.mjs`. The landing page is `site/src/components/Landing.astro` with strings in
  `site/src/i18n/landing/<code>.json` (same shape as `en.json`); translated core pages live in
  `site/src/content/docs/<code>/`. Change an English core page or landing string and update every language in the same
  commit (`site/scripts/check-i18n.mjs`). Untranslated pages fall back to English, `noindex` with an English canonical
  (`site/src/routeData.ts`); `hreflang` lists real translations only. Since v2.7.3 (DS-15) those fallbacks are not
  published: `site/scripts/drop-fallbacks.mjs` removes them after the build, menus link the English page, and
  `site/worker.js` 301-redirects an old `/<code>/<page>/` address to English. Markdown copies send a canonical `Link`
  header to their HTML page (`site/scripts/write-markdown.mjs`).
- SEO, GEO and AEO match the website: the JSON-LD uses the website's `@id`s (`site/scripts/seo.mjs`); a page's FAQPage
  is generated from the `### ` questions under a `<!-- faq -->` marker; every indexable page gets `<page>/index.md`
  (`site/scripts/write-markdown.mjs`). Titles 30–60 and descriptions 120–160 characters. Everything about the Space
  Works software (features, install, docs, comparisons, TinkerSpace usage) links to https://spaceworkslabs.tech/.
  Since v2.7.4 (2026-12-06, DS-16) no page here targets the Space Works software's search terms (makerspace,
  hackerspace and fab lab management software, TinkerSpace): such content lives on the website, and the retired
  `/makerspace-management/` and `/tinkerspace/` addresses (every language) 301 there from `site/worker.js`, whose
  target address comes from `site/scripts/product-site.mjs`.
- Facts about TinkerSpace and Space Works match the website: TinkerSpace uses Space Works for inventory, tool lending
  and machine management, across TinkerHub Kochi and TinkerHub Calicut for more than 1,000 members.
