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
