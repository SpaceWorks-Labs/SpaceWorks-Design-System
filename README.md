<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/readme/banner-dark.svg">
  <img alt="Space Works Design System: the open-source tokens, components, brand and rules behind Space Works makerspace and hackerspace software" src="brand/readme/banner-light.svg" width="100%">
</picture>

<p align="center">
  <a href="https://system.spaceworkslabs.tech/"><img src="https://img.shields.io/badge/site-system.spaceworkslabs.tech-006E63?style=flat-square&labelColor=142C2A" alt="Browse the design system site"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-AGPL--3.0--or--later-006E63?style=flat-square&labelColor=142C2A" alt="Licence: AGPL-3.0-or-later"></a>
</p>

The Space Works design system: brand guidelines, logo masters, icons, fonts, design tokens and the UX
pattern specs. Use it as a git submodule in any Space Works project so every surface draws from one source.

**Version: Space Works Design System v3.0.0** (`VERSION` = `3.0.0`). What changed, and what a product must change, is in [`docs/whats-new-v3.0.md`](docs/whats-new-v3.0.md); earlier releases are in [`docs/whats-new-v2.8.md`](docs/whats-new-v2.8.md), [`docs/whats-new-v2.7.4.md`](docs/whats-new-v2.7.4.md), [`docs/whats-new-v2.7.3.md`](docs/whats-new-v2.7.3.md), [`docs/whats-new-v2.7.2.md`](docs/whats-new-v2.7.2.md), [`docs/whats-new-v2.7.1.md`](docs/whats-new-v2.7.1.md) and [`docs/whats-new-v2.7.md`](docs/whats-new-v2.7.md); earlier releases are in [`docs/whats-new-v2.6.3.md`](docs/whats-new-v2.6.3.md), [`docs/whats-new-v2.6.2.md`](docs/whats-new-v2.6.2.md), [`docs/whats-new-v2.6.1.md`](docs/whats-new-v2.6.1.md), [`docs/whats-new-v2.6.md`](docs/whats-new-v2.6.md), [`docs/whats-new-v2.5.1.md`](docs/whats-new-v2.5.1.md), [`docs/whats-new-v2.5.md`](docs/whats-new-v2.5.md) and the changelog below.

> **Historical (v2.1.0, 2026-11-13; the current version is in the line at the top):** `VERSION` then read `2.1.0`; this is the additive publication target under decision 397, pending its tag and release. The v2.0.1 description above remains release history. (3-N01) — supersedes the version line above; see [current release guidance](docs/current-rules.md#cr-release-01) and [v2.1 notes](docs/whats-new-v2.1.md).

> **Current rule (v2.1.1, 2026-11-13):** `VERSION` reads `2.1.1`. v2.1.0 was tagged and released on 13 November 2026 ([PR #17](https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/pull/17)); v2.1.1 is its QA patch (see the changelog below). The two version notes above remain release history.

> **Current rule (v2.0.1, 2026-11-13):** Design System v2.0 is independent of app 0.12.0. v2.0.0 was released 2026-11-13; 2.0.1 is the fix checkpoint and ledger 397 sets phase 2 to v2.1.0. Observed at the 2026-11-13 batch baseline: local VERSION still reads 2.0.0 and tag v2.0.0 exists; publication and a target version are different facts. (1A-N01) — supersedes the line above; see [docs/current-rules.md#cr-release-01](docs/current-rules.md#cr-release-01).

> **SpaceWorks 1.0.0 (2026-11-19):** this design system is the stable baseline for the product release **SpaceWorks 1.0.0**. Its own version is unchanged at **v2.5.1** (`VERSION` and the latest published kit tag); these UX docs are docs only, so no new kit tag (as SW-630). The product and design-system versions are separate; see [What's new for SpaceWorks 1.0](docs/whats-new-spaceworks-1.0.md) and the [draft release entry](docs/releases/spaceworks-1.0.0.md).

> **v2.6.0 (2026-11-19):** new uniform rules for sign-in, outside services and analytics (DS-10). The note above was true when written; `VERSION` now reads **2.6.0**. The release adds rules only, so a product pinned at v2.5.1 keeps working unchanged.

> **v2.6.1 (2026-11-28):** the site is served only on Cloudflare at `https://system.spaceworkslabs.tech` (DS-11); the GitHub Pages copy is switched off. `VERSION` now reads **2.6.1**. The kit itself is unchanged, so a product pinned at v2.6.0 keeps working.

> **v2.6.2 (2026-11-28):** the pinned scroll story sets `will-change` while it moves, as its own rule always said. `VERSION` now reads **2.6.2**. Tokens, components and timings are unchanged.

> **v2.6.3 (2026-11-28):** `robots.txt` names the AI crawlers and allows AI training, the same policy as the Space Works website, and cookieless Cloudflare Web Analytics is approved for the two public sites (DS-12). `VERSION` now reads **2.6.3**. The kit is unchanged.

> **v2.7.0 (2026-11-29):** the site is in eleven languages (English plus es, pt, fr, de, it, ja, zh, hi, id and ml), with the website's search and answer-engine work, and new TinkerSpace and Compared pages (DS-14). `VERSION` read **2.7.0**. The kit is unchanged.

> **v2.7.1 (2026-11-29):** design audit fixes for the landing footer, header, language row, phone tables and language picker; the dark-theme pattern matches the website. `VERSION` read **2.7.1**. The kit is unchanged.

> **v2.7.2 (2026-11-29):** Astro 7.4.13 and sharp 0.35.5 close six Dependabot alerts on the site build, and the README gallery is refreshed with TinkerSpace, Compared and Malayalam rows. `VERSION` read **2.7.2**. The kit is unchanged.

> **v2.7.3 (2026-12-03):** untranslated language pages redirect to English instead of being published `noindex`, and Markdown copies name their page as canonical, fixing Search Console's indexing reports (DS-15); broken source links, short search descriptions and stale product-version lines are fixed. `VERSION` read **2.7.3**. Token values are unchanged; only the contrast matrix's WCAG links (and its checksum in `tokens/exports-manifest.json`) and the web starter's logo size attributes change in the kit.

> **v2.7.4 (2026-12-06):** the makerspace management and TinkerSpace pages, in every language, are retired and redirect permanently to the Space Works website, which owns those search terms (DS-16). `VERSION` read **2.7.4**. The kit is unchanged.

> **v2.8.0 (2026-12-27):** Woku, the workshop goblin, replaces Patch as the mascot (DS-17): a 3D character with twelve poses, eight expressions, fourteen loops, a walk, a dark set and `.blend` and `.glb` files. The reference `NotFoundPatch`, `PatchMoment` and `patch.css` are renamed for him, and every `mascot/patch*` path is gone. `VERSION` now reads **2.8.0**. Tokens, components and other motion are unchanged.
>
> **v3.0.0 (2027-01-01):** the first release since v2.7.2. It is a major release because every `mascot/patch*` path is gone (DS-19); it also adds the product documentation standard (DS-18). `VERSION` now reads **3.0.0**. Tokens, components and motion timing are unchanged.

```bash
git submodule add https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System.git design
```

**Browse it at [system.spaceworkslabs.tech](https://system.spaceworkslabs.tech/)**: the logo masters, colours, type,
voice, every design token and the UI specs, with its own landing page, published from this repository by `site/`.
Product docs are not hosted here or on a docs site of their own: every product serves its docs on its own domain at
`<domain>/docs`.

**Hosting: Cloudflare Workers only.** The site is served by Cloudflare Workers Static Assets at the root of
`https://system.spaceworkslabs.tech` (`site/wrangler.jsonc`; headers and redirects in `site/public/_headers` and
`_redirects`). `.github/workflows/deploy-cloudflare.yml` builds every pull request and, on `main`, deploys and
submits the sitemap to IndexNow. There is no GitHub Pages copy (DS-11). The address is set once in
`site/scripts/site-base.mjs`; `DESIGN_SITE_URL` and `DESIGN_SITE_BASE` override it. From `site/`:

| Command | What it does |
|---|---|
| `npm install && npm run dev` | Runs the site locally |
| `npm run build` | Builds `site/dist` and runs every check (tokens, links, publication, SEO, encoding) |
| `npm run preview` | Builds, then serves it on the local Cloudflare runtime at `http://localhost:8787` |
| `npm run deploy` | Builds and deploys to Cloudflare (after `npx wrangler login`) |
| `npm run indexnow` | Submits every URL in the built sitemap to IndexNow |

The build also publishes `/sitemap.xml` (every page with its last-updated date), `/llms.txt`, `/llms-full.txt` and
`/llms-small.txt` for AI answer engines.

**SEO, GEO and AEO.** Every build runs `site/scripts/check-seo.mjs`: it fails on a missing title, description, canonical or `og:image`, a page missing from the sitemap or a sitemap entry without `<lastmod>`, invalid JSON-LD, an FAQ question in JSON-LD that is not on the page, or a broken `robots.txt`/`llms.txt`, and warns on description length, duplicate titles and extra `<h1>`s. Site-wide structured data (SpaceWorks Labs, the creator, the design system and the SpaceWorks product) lives in `site/scripts/seo.mjs`. No page targets the Space Works software's search terms: those pages live on spaceworkslabs.tech, and the retired makerspace and TinkerSpace pages redirect there (`site/worker.js`, DS-16). Each Cloudflare deploy ends by submitting the sitemap to IndexNow (`site/scripts/indexnow.mjs`).

## Screenshots

> **Refreshed 2026-11-29 (v2.7.1).** The published site, captured from the production build in **both themes, side by side**: desktop (1440 px) light and dark, and the phone (390 px) light and dark. The Home row is the landing page; Home in Malayalam shows one of the ten translated landing pages. Each thumbnail links to the full image; all 60 files are in [`screenshots/site/`](screenshots/site/) and are re-captured with `node scripts/capture-site-screenshots.mjs` after a site build.

| Page | Desktop, light | Desktop, dark | Phone, light | Phone, dark |
|---|---|---|---|---|
| Home | <a href="screenshots/site/home-desktop-light.webp"><img alt="Home, desktop, light" src="screenshots/site/home-desktop-light.webp" width="240"></a> | <a href="screenshots/site/home-desktop-dark.webp"><img alt="Home, desktop, dark" src="screenshots/site/home-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/home-phone-light.webp"><img alt="Home, phone, light" src="screenshots/site/home-phone-light.webp" width="70"></a> | <a href="screenshots/site/home-phone-dark.webp"><img alt="Home, phone, dark" src="screenshots/site/home-phone-dark.webp" width="70"></a> |
| Home in Malayalam | <a href="screenshots/site/home-ml-desktop-light.webp"><img alt="Home in Malayalam, desktop, light" src="screenshots/site/home-ml-desktop-light.webp" width="240"></a> | <a href="screenshots/site/home-ml-desktop-dark.webp"><img alt="Home in Malayalam, desktop, dark" src="screenshots/site/home-ml-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/home-ml-phone-light.webp"><img alt="Home in Malayalam, phone, light" src="screenshots/site/home-ml-phone-light.webp" width="70"></a> | <a href="screenshots/site/home-ml-phone-dark.webp"><img alt="Home in Malayalam, phone, dark" src="screenshots/site/home-ml-phone-dark.webp" width="70"></a> |
| Components | <a href="screenshots/site/components-desktop-light.webp"><img alt="Components, desktop, light" src="screenshots/site/components-desktop-light.webp" width="240"></a> | <a href="screenshots/site/components-desktop-dark.webp"><img alt="Components, desktop, dark" src="screenshots/site/components-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/components-phone-light.webp"><img alt="Components, phone, light" src="screenshots/site/components-phone-light.webp" width="70"></a> | <a href="screenshots/site/components-phone-dark.webp"><img alt="Components, phone, dark" src="screenshots/site/components-phone-dark.webp" width="70"></a> |
| Button | <a href="screenshots/site/button-desktop-light.webp"><img alt="Button, desktop, light" src="screenshots/site/button-desktop-light.webp" width="240"></a> | <a href="screenshots/site/button-desktop-dark.webp"><img alt="Button, desktop, dark" src="screenshots/site/button-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/button-phone-light.webp"><img alt="Button, phone, light" src="screenshots/site/button-phone-light.webp" width="70"></a> | <a href="screenshots/site/button-phone-dark.webp"><img alt="Button, phone, dark" src="screenshots/site/button-phone-dark.webp" width="70"></a> |
| Token reference | <a href="screenshots/site/tokens-desktop-light.webp"><img alt="Token reference, desktop, light" src="screenshots/site/tokens-desktop-light.webp" width="240"></a> | <a href="screenshots/site/tokens-desktop-dark.webp"><img alt="Token reference, desktop, dark" src="screenshots/site/tokens-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/tokens-phone-light.webp"><img alt="Token reference, phone, light" src="screenshots/site/tokens-phone-light.webp" width="70"></a> | <a href="screenshots/site/tokens-phone-dark.webp"><img alt="Token reference, phone, dark" src="screenshots/site/tokens-phone-dark.webp" width="70"></a> |
| Colour | <a href="screenshots/site/colour-desktop-light.webp"><img alt="Colour, desktop, light" src="screenshots/site/colour-desktop-light.webp" width="240"></a> | <a href="screenshots/site/colour-desktop-dark.webp"><img alt="Colour, desktop, dark" src="screenshots/site/colour-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/colour-phone-light.webp"><img alt="Colour, phone, light" src="screenshots/site/colour-phone-light.webp" width="70"></a> | <a href="screenshots/site/colour-phone-dark.webp"><img alt="Colour, phone, dark" src="screenshots/site/colour-phone-dark.webp" width="70"></a> |
| Logo | <a href="screenshots/site/logo-desktop-light.webp"><img alt="Logo, desktop, light" src="screenshots/site/logo-desktop-light.webp" width="240"></a> | <a href="screenshots/site/logo-desktop-dark.webp"><img alt="Logo, desktop, dark" src="screenshots/site/logo-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/logo-phone-light.webp"><img alt="Logo, phone, light" src="screenshots/site/logo-phone-light.webp" width="70"></a> | <a href="screenshots/site/logo-phone-dark.webp"><img alt="Logo, phone, dark" src="screenshots/site/logo-phone-dark.webp" width="70"></a> |
| Motion principles | <a href="screenshots/site/motion-desktop-light.webp"><img alt="Motion principles, desktop, light" src="screenshots/site/motion-desktop-light.webp" width="240"></a> | <a href="screenshots/site/motion-desktop-dark.webp"><img alt="Motion principles, desktop, dark" src="screenshots/site/motion-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/motion-phone-light.webp"><img alt="Motion principles, phone, light" src="screenshots/site/motion-phone-light.webp" width="70"></a> | <a href="screenshots/site/motion-phone-dark.webp"><img alt="Motion principles, phone, dark" src="screenshots/site/motion-phone-dark.webp" width="70"></a> |
| Overlays | <a href="screenshots/site/overlays-desktop-light.webp"><img alt="Overlays, desktop, light" src="screenshots/site/overlays-desktop-light.webp" width="240"></a> | <a href="screenshots/site/overlays-desktop-dark.webp"><img alt="Overlays, desktop, dark" src="screenshots/site/overlays-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/overlays-phone-light.webp"><img alt="Overlays, phone, light" src="screenshots/site/overlays-phone-light.webp" width="70"></a> | <a href="screenshots/site/overlays-phone-dark.webp"><img alt="Overlays, phone, dark" src="screenshots/site/overlays-phone-dark.webp" width="70"></a> |
| Accessibility | <a href="screenshots/site/accessibility-desktop-light.webp"><img alt="Accessibility, desktop, light" src="screenshots/site/accessibility-desktop-light.webp" width="240"></a> | <a href="screenshots/site/accessibility-desktop-dark.webp"><img alt="Accessibility, desktop, dark" src="screenshots/site/accessibility-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/accessibility-phone-light.webp"><img alt="Accessibility, phone, light" src="screenshots/site/accessibility-phone-light.webp" width="70"></a> | <a href="screenshots/site/accessibility-phone-dark.webp"><img alt="Accessibility, phone, dark" src="screenshots/site/accessibility-phone-dark.webp" width="70"></a> |
| Adoption | <a href="screenshots/site/adoption-desktop-light.webp"><img alt="Adoption, desktop, light" src="screenshots/site/adoption-desktop-light.webp" width="240"></a> | <a href="screenshots/site/adoption-desktop-dark.webp"><img alt="Adoption, desktop, dark" src="screenshots/site/adoption-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/adoption-phone-light.webp"><img alt="Adoption, phone, light" src="screenshots/site/adoption-phone-light.webp" width="70"></a> | <a href="screenshots/site/adoption-phone-dark.webp"><img alt="Adoption, phone, dark" src="screenshots/site/adoption-phone-dark.webp" width="70"></a> |
| Current rules | <a href="screenshots/site/current-rules-desktop-light.webp"><img alt="Current rules, desktop, light" src="screenshots/site/current-rules-desktop-light.webp" width="240"></a> | <a href="screenshots/site/current-rules-desktop-dark.webp"><img alt="Current rules, desktop, dark" src="screenshots/site/current-rules-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/current-rules-phone-light.webp"><img alt="Current rules, phone, light" src="screenshots/site/current-rules-phone-light.webp" width="70"></a> | <a href="screenshots/site/current-rules-phone-dark.webp"><img alt="Current rules, phone, dark" src="screenshots/site/current-rules-phone-dark.webp" width="70"></a> |
| Decisions | <a href="screenshots/site/decisions-desktop-light.webp"><img alt="Decisions, desktop, light" src="screenshots/site/decisions-desktop-light.webp" width="240"></a> | <a href="screenshots/site/decisions-desktop-dark.webp"><img alt="Decisions, desktop, dark" src="screenshots/site/decisions-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/decisions-phone-light.webp"><img alt="Decisions, phone, light" src="screenshots/site/decisions-phone-light.webp" width="70"></a> | <a href="screenshots/site/decisions-phone-dark.webp"><img alt="Decisions, phone, dark" src="screenshots/site/decisions-phone-dark.webp" width="70"></a> |
| Compared | <a href="screenshots/site/compare-desktop-light.webp"><img alt="Compared, desktop, light" src="screenshots/site/compare-desktop-light.webp" width="240"></a> | <a href="screenshots/site/compare-desktop-dark.webp"><img alt="Compared, desktop, dark" src="screenshots/site/compare-desktop-dark.webp" width="240"></a> | <a href="screenshots/site/compare-phone-light.webp"><img alt="Compared, phone, light" src="screenshots/site/compare-phone-light.webp" width="70"></a> | <a href="screenshots/site/compare-phone-dark.webp"><img alt="Compared, phone, dark" src="screenshots/site/compare-phone-dark.webp" width="70"></a> |

## Product screens by area

The best screen per component or pattern area (product rules [section 12.6](docs/product-rules.md#126-readme-gallery-features-dashboards-modules-and-connections-every-repository)), taken from a real Space Works product (seeded showcase data, 2026-11-13 capture) and from this site. Every image is a light and dark pair that follows your colour scheme. Forms and the display (TV) screen are not shown yet: their captures are still to be retaken in the current palette (see [`screenshots/ux/RECAPTURE.md`](screenshots/ux/RECAPTURE.md)).

<table>
<tr>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/ux/auth-sign-in-desktop-dark.webp"><img src="screenshots/ux/auth-sign-in-desktop-light.webp" alt="The staff console sign-in: passkey, email and password on the left, a brand panel on the right." width="480"></picture><br><b>Sign-in and auth</b></td>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/ux/table-team-desktop-dark.webp"><img src="screenshots/ux/table-team-desktop-light.webp" alt="The Staff and roles table with a role filter and one card per person." width="480"></picture><br><b>Tables</b></td>
</tr>
<tr>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/ux/list-guests-desktop-dark.webp"><img src="screenshots/ux/list-guests-desktop-light.webp" alt="The event Registrations list with search, status and ticket filters and badge printing." width="480"></picture><br><b>Lists</b></td>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/ux/detail-overview-desktop-dark.webp"><img src="screenshots/ux/detail-overview-desktop-light.webp" alt="An event's overview with essentials, a readiness checklist and an at-a-glance panel." width="480"></picture><br><b>Detail pages</b></td>
</tr>
<tr>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/ux/flow-check-in-desktop-dark.webp"><img src="screenshots/ux/flow-check-in-desktop-light.webp" alt="The event check-in step with a live count, online scan and an offline roster." width="480"></picture><br><b>Flows</b></td>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/ux/workspace-dashboard-desktop-dark.webp"><img src="screenshots/ux/workspace-dashboard-desktop-light.webp" alt="The dashboard: an overdue banner and a Waiting on me grid of counts." width="480"></picture><br><b>Dashboard</b></td>
</tr>
<tr>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/ux/public-event-desktop-dark.webp"><img src="screenshots/ux/public-event-desktop-light.webp" alt="A public event page with date, venue, price and a Join this event panel." width="480"></picture><br><b>Public pages</b></td>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/site/motion-desktop-dark.webp"><img src="screenshots/site/motion-desktop-light.webp" alt="The motion guidance page of the design site, with its catalogue and tokens." width="480"></picture><br><b>Motion</b></td>
</tr>
<tr>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/site/logo-desktop-dark.webp"><img src="screenshots/site/logo-desktop-light.webp" alt="The logo page: primary, horizontal, symbol and app icon masters, light and reversed." width="480"></picture><br><b>Logo</b></td>
<td width="50%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/site/overlays-desktop-dark.webp"><img src="screenshots/site/overlays-desktop-light.webp" alt="The overlays page of the design site: dialogs, sheets, popovers and toasts." width="480"></picture><br><b>Overlays</b></td>
</tr>
</table>

## Contents

> **Current rule (v2.0.1, 2026-11-13):** The current brand book is v2 (50 pages); the retained v1 book is historical (17 pages). The three type families are Gilroy, Outfit and Unbounded. Start with [Current rules](docs/current-rules.md) and use [Voice and content](docs/voice-and-content.md) for product writing. (1A-N02) — supersedes the line above; see [docs/current-rules.md#cr-scope-01](docs/current-rules.md#cr-scope-01).

| Folder | What it holds |
|---|---|
| `brand/` | `space-works-brand-guidelines-v2.pdf` (current, 50 pages, built from `brand/guidelines-v2/`) and `space-works-brand-guidelines-v1.pdf` — the source of truth for logo, colour, type, icons and voice; where they differ, v2 wins |
| `logo/` | Ten vector masters exported directly from Figma, with matching 4× PNGs: `symbol`, `symbol-reversed`, `symbol-one-colour-ink`, `lockup-stacked`, `lockup-stacked-reversed`, `lockup-stacked-one-colour-ink`, `lockup-horizontal`, `lockup-horizontal-reversed`, `lockup-horizontal-one-colour-ink`, `app-icon` |
| `mascot/` | **Woku**, the workshop goblin mascot: `woku` (hero), `icon`, four `views/`, eight `expressions/`, twelve `poses/`, fourteen animated `loops/` and the `walk/` sheets, as PNG, WebP and GIF; `dark/` holds the same files with a thin Warm Cream sticker border for dark surfaces only; `3d/` holds the `.blend` and `.glb` files and the scripts that build him. Character, usage rules and build steps in `mascot/README.md` |
| `icons/` | `favicon.svg`, PNG app icons (16, 32, 180, 192, 512) and the 1200×630 social card |
| `fonts/` | Gilroy Light and ExtraBold (the free weights only, WOFF2), Outfit and Unbounded (OFL, WOFF2). See `fonts/README.md`. |
| `tokens/` | `tokens.css` (`@font-face` + light/dark colour variables as RGB triplets) and `tokens.json` (the same colours as hex, plus the seven brand colours) |
| `motion/box-open/` | The **box-open loader**, the loading animation used everywhere in Space Works: `box-open.css`, the SVG markup, a standalone `demo.html` and the React components (`LogoLoader`, `BoxSpinner`, `BoxArt`). Usage, sizes, timing and accessibility in `motion/box-open/README.md` |
| `motion/theme-reveal/` | The **theme reveal**, the light/dark switch animation (circle growing from the toggle, 720 ms, cross-fade fallback, instant under reduced motion): `theme-reveal.css`, framework-free `theme-reveal.js`, a standalone `demo.html`, the app's React files and an animated preview. Usage in `motion/theme-reveal/README.md` |
| `motion/README.md` | The **motion kit index**: every animation in the product (49 rows) mapped to a reusable folder (`route-transition/`, `page-enter/`, `scroll-reveal/`, `overlays/`, `toast/`, `sidebar/`, `collapse/`, `skeleton/`, `hover-press/`, `feedback/`, `delight/`, `kiosk-display/`, plus `box-open/`, `theme-reveal/`, `search/`). Each folder has framework-free CSS from the app, `react/` copies, a light/dark `demo.html`, animated previews and a README (where, why, tokens, trigger, reduced motion, dark, do and don't) |
| `docs/` | `motion.md` (**every animation in the product**: where, why, tokens, plus the "which animation to use" guide and the logo hover rule), `theming.md` (**how to implement the light/dark switch** with these tokens: tokens, `html.dark`, pre-paint script, React and plain-JS examples), `ui-brand-spec.md` (token derivations, contrast ratios, states, status pills, type scale, logo use), `ux-spec.md` (**Space Works UX**: our interaction patterns, reusable layouts, navigation and screen specs), `ux-screens-longtail.md` (remaining screens) |
| `docs/` (more) | `product-rules.md` (the product and engineering rules every SpaceWorks-Labs product follows, with a per-product checklist), `decisions.md` (every design decision and its reason), `lessons-learned.md` (what went wrong and what we do now) and `whats-new-v2.0.md` (what's new in Design System v2.0, which ships alongside SpaceWorks 0.12.0) |
| `docs/ux-rules.md` | [**SpaceWorks UX rules**](docs/ux-rules.md) (adapted from ui-ux-pro-max): behaviour rules by priority, mapped to our screens and patterns, with the pre-delivery UX checklist; the visual system is unchanged |
| `tokens/previews/` | Rendered previews of the colour tokens, light and dark |
| `screenshots/ux/` | Screenshots of Space Works UX in Space Works Events (light, dark and phone), used by the site's UX pages |
| `site/` | The Starlight website served by Cloudflare Workers at system.spaceworkslabs.tech; `scripts/sync-kit.mjs` copies the kit in at build time, and `scripts/split-docs.mjs` lists which long docs are published as an overview plus one page per part (the Markdown here stays one file) |
| `references/yuyu/` | The reference boards from [Yuyu](https://github.com/twilighty-abhi/yuyu) that inspired Space Works UX |

## Brand at a glance

- **Colours:** Deep Ink `#142C2A`, Maker Teal `#006E63`, Workshop Orange `#FF7447`, Citron `#DFFF8F`,
  Sky Blue `#B5CDFF`, Warm Yellow `#FFD447`, Warm Cream `#FFF4E8`. Neutral first, accent second. Never
  orange text on cream. Every status pairs colour with a word or icon.
- **Type:** Gilroy ExtraBold for display headings, Gilroy Light for light display text (the only Gilroy
  weights that ship), Outfit for body and interface text, Unbounded for one short accent phrase per layout.
- **Logo:** use the masters as supplied — no stretching, rotating, recolouring or effects. Clear space is
  a quarter of the symbol height on every side. Symbol at least 48 px; primary lockup at least 180 px wide.
- **Mascot:** Woku, the workshop goblin: small, cream and permanently unimpressed, in a lime hard hat and a dark green
  cape. He is the friendly face for empty states, onboarding and merch; the box symbol stays the logo. See
  [mascot/README.md](mascot/README.md).
- **Voice:** clear, warm and specific. "No parts added yet. Add your first item." Brand name in copy:
  Space Works. Wordmark: space works.

## Using the tokens

```css
@import "design/tokens/tokens.css";

body { background: rgb(var(--color-bg)); color: rgb(var(--color-ink)); font-family: var(--font-sans); }
h1, h2, h3 { font-family: var(--font-display); font-weight: 600; }
.button-primary { background: rgb(var(--color-accent)); color: rgb(var(--color-on-accent)); }
```

Add the class `dark` to `<html>` for dark mode. The font URLs in `tokens.css` are relative to the
`tokens/` folder.

## Changelog

- **v3.0.0 — the first release since v2.7.2 (2027-01-01).** A major release: every `mascot/patch*` path and the `NotFoundPatch`, `PatchMoment` and `patch.css` references are gone, replaced by Woku (DS-17, DS-19). New product rule 12.7 and the [product documentation standard](docs/docs-standard.md) (DS-18). Three Woku fixes: `woku.css` limits its reduced-motion block to Woku, `NotFoundWoku` shows a still pose under reduced motion, and the 512 px pose stills are in `mascot/poses/` and `mascot/dark/poses/`. Three mascot rules (DS-20): the overdue pose and angry loop are not for product screens, a pose with a message needs the same words beside it, and animation longer than five seconds can be paused or stops. The site home page no longer scrolls sideways in Malayalam on narrow phones. It also carries the v2.7.3 and v2.7.4 site changes, which were never released on their own. Tokens, components and motion timing are unchanged. See [`docs/whats-new-v3.0.md`](docs/whats-new-v3.0.md), which lists what a product must change.

- **v2.8.0 — Woku replaces Patch (2026-12-27).** The mascot is now Woku, the workshop goblin, built in 3D from code in `mascot/3d/`. `mascot/` has his hero, icon, turnaround, eight expressions, twelve poses, fourteen animated loops and the left and right walk, light and dark, plus editable `.blend` and web-ready `.glb` files. Patch's files are removed; the reference 404 pet and moment are `NotFoundWoku`, `WokuMoment` and `woku.css`. See [`docs/whats-new-v2.8.md`](docs/whats-new-v2.8.md).
- **v2.7.4 — the software's search terms stay on the website (2026-12-06).** The "Makerspace, hackerspace and fab lab management software" and "TinkerSpace" pages, in English and ten languages, competed in search with spaceworkslabs.tech for the software's own terms. They are retired: their 22 addresses redirect permanently to the website's makerspace management guide, its language home pages and its TinkerSpace page (`site/worker.js`). The landing page's TinkerSpace section and footer link to the website, and the site's keywords keep to the design system. See [`docs/whats-new-v2.7.4.md`](docs/whats-new-v2.7.4.md).
- **v2.7.3 — untranslated pages redirect to English (2026-12-03).** The roughly 1,500 English fallback pages under other languages, which Search Console reported as "Excluded by 'noindex' tag", are no longer published; their addresses redirect permanently to English and menus link English directly. Markdown copies send a canonical `Link` header. The component pages' app-source links follow the product's `dev` branch, where the files live; every page has a 120–160 character description (now a build failure otherwise); pages that named SpaceWorks 0.12.0 as the current app say Space Works 1.0; heading-anchor labels are localised and kept out of the Markdown copies; and the logo images have intrinsic sizes. See [`docs/whats-new-v2.7.3.md`](docs/whats-new-v2.7.3.md).
- **v2.7.2 — dependency security and a fresh gallery (2026-11-29).** Astro 7.4.13 and sharp 0.35.5 (postcss-selector-parser pinned to 6.1.6) close six Dependabot alerts; `npm audit` is clean. All 60 README captures are refreshed, adding TinkerSpace, Compared and the Malayalam landing page. See [`docs/whats-new-v2.7.2.md`](docs/whats-new-v2.7.2.md).
- **v2.7.1 — design audit fixes (2026-11-29).** The landing footer note no longer shrinks to one word per line, the language row and header fit every language, tables of four to six columns scroll on phones, the language picker fits long names, and the dark-theme pattern matches the website. See [`docs/whats-new-v2.7.1.md`](docs/whats-new-v2.7.1.md).
- **v2.7.0 — eleven languages, TinkerSpace and the website's search work (2026-11-29).** The landing page and twelve core pages are in English, Spanish, Portuguese, French, German, Italian, Japanese, Simplified Chinese, Hindi, Indonesian and Malayalam, with reciprocal `hreflang`. Untranslated pages fall back to English, `noindex` (DS-14, [CR-I18N-01](docs/current-rules.md#cr-i18n-01)). New pages: [TinkerSpace](https://system.spaceworkslabs.tech/tinkerspace/), which runs its inventory and machine management on Space Works, and [Compared](https://system.spaceworkslabs.tech/compare/). The structured data now uses the website's identifiers and adds a WebPage, a breadcrumb and an FAQ on every page. Every page gets a Markdown copy, full-snippet robots meta and stricter headers. `check-seo.mjs` and the new `check-i18n.mjs` guard all of it. See [`docs/whats-new-v2.7.md`](docs/whats-new-v2.7.md).
- **v2.6.3 — the same crawler policy as the website (2026-11-28).** `robots.txt`, written by `site/scripts/sync-publications.mjs`, now names OpenAI, Anthropic, Perplexity, Google, Apple, Microsoft, Meta, Common Crawl, Amazon, DuckDuckGo and Mistral crawlers and signals `search=yes, ai-input=yes, ai-train=yes`, as spaceworkslabs.tech does. Raw kit downloads, examples and thumbnails stay excluded for every crawler. Cloudflare Web Analytics is approved as the cookieless page-analytics provider of the website and this site, without a consent banner (DS-12, [CR-ANALYTICS-01](docs/current-rules.md#cr-analytics-01)). See [`docs/whats-new-v2.6.3.md`](docs/whats-new-v2.6.3.md).
- **v2.6.2 — the pinned scroll story composites while it moves (2026-11-28).** The `[data-moving]` rule in `motion/scroll-reveal/scroll-reveal.css` and `react/landing-scroll.css` was empty, and the plain-JS `scroll-reveal.js` never set `data-moving`, so the scaled frame and fading layers were repainted on every scroll frame and the hero stuttered. The rule now sets `will-change: transform, opacity` on the moving pieces (backdrop and figure included), and `scroll-reveal.js` toggles `data-moving` while progress is between 0 and 1, as `useScrollSequence.ts` already did. Every site page now also links the Apple touch icon, a web manifest and a theme colour. See [`docs/whats-new-v2.6.2.md`](docs/whats-new-v2.6.2.md).
- **v2.6.1 — hosted only on Cloudflare, one dated sitemap, a date on every page (2026-11-28).** The site is served only by Cloudflare Workers Static Assets at `https://system.spaceworkslabs.tech`; the GitHub Pages deploy is removed and Pages switched off, so search engines see one copy (DS-11). `/sitemap.xml` replaces `sitemap-index.xml` and `sitemap-0.xml` (both redirect to it) and gives every page a `<lastmod>`; pages published from repository sources now show "Last updated". The `workers.dev` and preview addresses answer with `X-Robots-Tag: noindex`. Short and long search descriptions and one duplicate title are fixed, and the brand book's QR codes point at the new address. See [`docs/whats-new-v2.6.1.md`](docs/whats-new-v2.6.1.md).

- **v2.6.0 — one sign-in list, one outside-services contract, analytics for every product (2026-11-19).** New product rule 15: every product with accounts supports password, Google, Apple, GitHub, any OIDC provider, SAML 2.0, passkeys and phone code by SMS (all but password off until the operator switches them on), with two-step sign-in and recovery codes, device checks for the phone apps, sessions and "sign out everywhere". New rule 16: one contract for outside services and one provider list each for email (SMTP, Amazon SES, Resend, Postmark), SMS (Twilio, MSG91), push (FCM, APNs), chat (Slack, Discord, Mattermost, Telegram, signed webhook) and AI (Anthropic API). Rule 8.2 names every product, web and native, and adds Mixpanel; new rule 8.4 keeps one list of event names. Rules only: no token, component or asset changes. See [`docs/whats-new-v2.6.md`](docs/whats-new-v2.6.md).

- **v2.5.1 — theme toggle colours, docs at `<domain>/docs`, screenshots in both themes (2026-11-15).** The theme toggle has one neutral treatment in both themes (panel fill, control-outline boundary, ink icon, ink boundary on hover) instead of a teal "pressed" chip in dark only, and no longer flashes the old theme's colours during the circle reveal. One docs-hosting rule for every product: the design system is at `system.<domain>`, and each product serves its own docs at `<domain>/docs` (no `docs.<domain>`, no separate docs site or repository). The landing page gains an "In both themes" section, the README gallery shows light and dark side by side, and all 48 site captures are refreshed. The brand PDFs, image metadata and font tables were checked: credit is to SpaceWorks Labs only. See [`docs/whats-new-v2.5.1.md`](docs/whats-new-v2.5.1.md).

- **v2.5.0 — one uniform rule set, hosted at system.<domain> (2026-11-14).** The site is served at `system.<domain>` with its own landing page (base path configurable through `DESIGN_SITE_BASE` and `DESIGN_SITE_URL`; GitHub Pages keeps working by default). The landing page matches the SpaceWorks landing look with design-system content only. The rules are uniform: per-repository setup sections and "where each product stands" are removed, and roles are named generically. New rules: version-based releases (12.4), mobile apps have no landing page (12.5), one opt-in Mixpanel analytics rule (8.3). Credit is to SpaceWorks Labs only. The theme toggle's boundary, pressed state and focus ring now use tokens. See [`docs/whats-new-v2.5.md`](docs/whats-new-v2.5.md).

- **v2.1.1 — QA patch: fixed surfaces, focus, encoding, rules (2026-11-13).** A full QA of the 157-page site at 390, 768, 1280 and 1680 in light and dark. **Fixed surfaces keep their own look:** a light demo card on a dark page drew its loader, inline and logo marks cream-on-cream (blank) because the kit reads `html.dark`; marks on themed cards now carry the kit's forced ground (`g-light` / `g-dark`), kept in step when a demo switches theme, and cards, logo stages and mascot frames keep their own focus ring and Play controls instead of the page theme's (a citron ring on cream measured 1.03:1). **Encoding repair:** em and en dashes, multiplication signs, middle dots and curly quotes written as `?` in v2.1.0 are restored in 27 files (wording unchanged). **Accessibility:** the theming demo's Light/Dark/System radios have one tab stop and arrow keys (DSA-010), task-list checkboxes are named, sideways-scrolling tables are keyboard-reachable, Play/Pause previews drop the contradictory `aria-pressed`, the four kit demos without one get the brand focus ring, and the install command no longer pushes the home, downloads and kit pages sideways on phones. The header badge links to the notes for the version it shows. **Rules:** product rules §2.5 (release images are the frontend and the backend only; object storage is Silo or any S3-compatible store; SW-433) and §12.3 (one README structure for every repository; SW-436). **New guards:** `scripts/check-box-grounds.mjs`, `scripts/check-site-qa.mjs` and `scripts/check-encoding.mjs` (run by the site build); lessons 42 and 43. Findings: `handover/reports/DS-QA-v2.1.1.md` in the SpaceWorks repository.

- **v2.1.0 — publication and adoption (2026-11-13; release target until tagged).** Adds 19 named component references, platform adoption guides, accessibility and content guidance, a current-rules register, release/contribution guidance and portable web/Android/iOS token exports with usage and contrast matrices. The site preserves the full motion READMEs, publishes source examples and checksum downloads, pins installation links from `VERSION`, and generates static preview posters before the build. Motion flow and accessible controls build on the v2.0.1 logo fix; the coloured box follows SW-412 and black-and-white marks retain their documented behaviour. See [What's new in v2.1](docs/whats-new-v2.1.md).

- **v2.0.1 — logo closed state (SW-389).** The shut box now shows all four flaps in the logo's own colours in both themes — top-left and bottom-right green, top-right and bottom-left orange — and each flap keeps its colour through the whole fold, so open and shut read as the same mark. The no-holes, overlap-order, static-rest and reduced-motion guarantees from v2.0 stay. `scripts/check-box-frames.mjs` now checks the four regions by position, previews and the brand guidelines v2 PDF are regenerated, and lesson 40 records why counting colours alone is not enough.

- **Motion kit added in Design System v2.0** in `motion/`: twelve new animation families (route transition, page enter, scroll reveal and pinned hero, overlays, toast, sidebar indicator, collapse and chevrons, skeleton and progress, hover and press, feedback, delight, kiosk and display), each reusable like the box-open loader (CSS copied from the app, `react/` copies, `demo.html`, animated previews checked by `scripts/check-previews.mjs`, README), indexed in `motion/README.md`. `docs/motion.md` gains the animations the audit found missing (splash flight, chevrons, card tilt, logo flap pop and others). The site has a page per family under Motion, plus a "Design decisions" page from `docs/decisions.md`.
- **Theme reveal template** added in `motion/theme-reveal/`: the light-to-dark circle reveal as a reusable template (CSS, framework-free JS with `switchTheme(next, originEl)`, `demo.html`, the app's React files, animated preview checked by `scripts/check-previews.mjs`). `docs/theming.md` gains a "Switch animation" section; the design site's own theme toggle and the Theming demo now use it, and there is a new Motion page, Theme switch.

### v2.0 token sync (ships alongside SpaceWorks 0.12.0)

- **README banner** added: `brand/readme/banner-light.svg` and `banner-dark.svg` (1280×320, rounded corners, the lockup masters, the seven brand colours; text is outlined from Gilroy ExtraBold and Outfit by `brand/readme/make-banner.py`, so GitHub shows the brand fonts; no external references), shown through a `<picture>` that follows the reader's colour scheme.
- **`docs/motion.md` and `docs/theming.md` added.** `motion.md` catalogues every shipped animation (where, why, tokens, trigger, reduced motion, dark), gives the "which animation to use where" defaults and the rules, including the new logo rule: **the Space Works mark opens (one-shot box opening, 1600 ms) on hover and keyboard focus everywhere it appears; it never loops except as the loader; tenant logos never animate; no hover animation on touch; reduced motion shows the static mark.** `theming.md` documents the light/dark switch (token layer, `html.dark`, system preference, pre-paint script, meta theme-color, React and plain examples). `motion/box-open/` documents the hover/focus one-shot usage.

> **Current rule (v2.0.1, 2026-11-13):** SW-367 (2026-11-13) specifies the full hover/focus cycle: fold shut 600 ms then open 1600 ms (2200 ms total), finishing once without restart. The 1600 ms value above is the opening phase only; SW-389 governs the four-colour closed state. (1A-N04) — supersedes the line above; see [docs/current-rules.md#cr-motion-01](docs/current-rules.md#cr-motion-01).
- **Dark theme is one solid black family** (decision 316, superseding the green-tinted dark of 275/300). Neutral
  surfaces only, no green or teal tint; teal, Citron and orange stay accents.
- **Old green-black dark → new solid-black dark** (`:root.dark`, as RGB triplets):
  `bg` 20 44 42 → 0 0 0 · `surface` 25 57 53 → 11 11 11 · `panel` 31 67 63 → 20 20 20 · `hover` 37 77 72 → 28 28 28 ·
  `line` 77 109 103 → 44 44 44 · `outline` 147 161 152 → 120 120 120 · `muted` 199 196 186 → 172 172 172 ·
  `sidebar` 17 53 50 → 11 11 11 · `sidebar-hover` 37 77 72 → 28 28 28 · `accent-soft` / `brand-soft` 26 74 69 → 18 29 28 ·
  `accent-ink` / `brand-ink` / `brand-boundary` 171 200 188 → 128 177 166 · `emphasis-soft` 47 70 64 → 34 26 23 ·
  `success-soft` 44 80 69 → 32 34 27 · `success-ink` 223 255 143 → 233 252 170 · `warn-soft` 47 77 64 → 34 32 23 ·
  `warn-ink` 255 212 71 → 255 222 119 · `info-soft` 42 77 76 → 30 31 34 · `info-ink` 181 205 255 → 203 217 248 ·
  `shadow-color` 20 44 42 → 0 0 0. `ink`, `focus`, the accent fills and the status fills are unchanged.
- **New token `scrim`** (dialog backdrop): light 20 44 42 (Deep Ink), dark 0 0 0.
- **Dark palette re-checked against the app on 2026-11-13:** all 55 `:root.dark` colour tokens match SpaceWorks
  0.12.0 exactly. Added the **chart series tokens** (`--chart-accent/-info/-success/-warn/-danger`, light and dark; dark
  uses the ink/fill variants for contrast) under `chart` in `tokens.json`, and the box loader's colours under `loader`.

> **Current rule (v2.0.1, 2026-11-13):** SW-380 (2026-11-13) uses --chart-1 through --chart-5, the same bright teal/orange/citron/sky/yellow in both themes, with --chart-edge boundaries/casings. The named ink/fill series recipe above is historical; danger is not an ordinary series colour. (1A-N03) — supersedes the line above; see [docs/current-rules.md#cr-chart-01](docs/current-rules.md#cr-chart-01).
- **Box-open loader** added in `motion/box-open/`: the logo box opens, holds, folds shut and repeats (4400 ms
  cycle, 1600 ms one-shot opening, still open logo under reduced motion), with a `mono` variant for buttons.
- **Motion tokens** added (`--sw-dur-*`, `--sw-ease-*`, `--sw-enter-y`, `--sw-pop-*`, `--sw-slide-x`), also under `motion`
  in `tokens.json`. See `docs/ui-brand-spec.md` section E.
- **Aurora card look** (decision 317a) recoloured to the brand: Maker Teal header, Citron ribbon, Warm Cream body, Deep Ink
  text, Workshop Orange tail; layout unchanged. Recorded under `cards.aurora` in `tokens.json`.
- **Fonts** (decision 299): only the free Gilroy weights (Light 300, ExtraBold 800) ship, with Outfit and Unbounded (OFL)
  for everything else; the paid Gilroy weights are removed.

## Credits

**Space Works UX** (the patterns, layouts and interaction details in `docs/ux-spec.md`) is our own
interaction system. It was inspired by [Yuyu](https://github.com/twilighty-abhi/yuyu), whose screens we
studied as reference boards (kept in `references/yuyu/`). The visual identity — colour, type, logo, icons and voice — comes only from the Space Works
brand guidelines in `brand/`.

## Export provenance

The kit was exported from the connected Figma file on 15 October 2026 using MCP Go+.
`brand/figma-styles.json` records source node IDs, all seven paint styles and ten text styles.
`brand/guidelines/` contains all 17 pages as individual SVG and PNG files. The logo library is
also exported as `brand/logo-masters.svg` and `.png`. SVG text is outlined; the editable source remains in Figma.

See [brand/README.md](brand/README.md) for asset selection and [fonts/README.md](fonts/README.md) for font provenance.

## License

Space Works design assets in this repository are licensed under the
**[GNU Affero General Public License v3](LICENSE)** (`AGPL-3.0-or-later`), the same as
[Space Works](https://github.com/SpaceWorks-Labs/SpaceWorks).

Third-party material keeps its own licence and is not relicensed: the fonts in `fonts/` (see
`fonts/LICENSES/` and [fonts/README.md](fonts/README.md)) and the Yuyu reference boards in
`references/yuyu/` (see [Yuyu](https://github.com/twilighty-abhi/yuyu)).
