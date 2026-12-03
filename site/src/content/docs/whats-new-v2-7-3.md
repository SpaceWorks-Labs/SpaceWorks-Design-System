---
title: "What's new in v2.7.3"
description: "Design System v2.7.3 redirects untranslated language pages to English and points Markdown copies at their page, fixing Search Console indexing reports."
editUrl: https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/edit/main/docs/whats-new-v2.7.3.md
---

:::note[Source]
This page is published from [`docs/whats-new-v2.7.3.md`](https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/blob/main/docs/whats-new-v2.7.3.md). Edit it there.
:::


Design System **v2.7.3**, 3 December 2026. A patch to [v2.7.2](/whats-new-v2-7-2/). No token, component or motion
changes.

## Fixed

- **"Excluded by 'noindex' tag" in Search Console.** Pages that are not translated were published under every language
  as English copies marked `noindex`, about 1,500 of them. They are no longer published: an old
  `/<language>/<page>/` address redirects permanently to the English page (`site/worker.js`), and menus in another
  language link the English page directly (decision DS-15). On an untranslated page, the language picker leads to
  that language's landing page, and site search no longer lists the removed copies (`pagefind` 1.5.2 is now a
  direct dependency so `site/scripts/drop-fallbacks.mjs` can rebuild the index).
- **Markdown copies.** Every `<page>/index.md` names its HTML page as canonical in a `Link` header, so search engines
  fold it into the page instead of crawling it as a duplicate.
- **Rendering for search engines.** `robots.txt` now allows `/kit/fonts/`, `/kit/motion/`, `/kit/logo/` and
  `/kit/screenshots/`: every page loads files from them, and blocking them kept crawlers from rendering pages as
  readers see them. Raw downloads, examples, thumbnails and the standalone motion demos stay excluded.
- **One software entity.** The structured data names the Space Works software by the website's own identifier,
  `https://spaceworkslabs.tech/platform/#software`, instead of one the website never defined.
- **Broken source links.** The component pages linked the product's `main` branch, where `Tabs.tsx`, `StatusPill.tsx`,
  `OverflowMenu.tsx`, `LanguageSwitcher.tsx`, `WordFeedback.tsx` and four other inspected files do not exist; every
  "App source" link now follows the product's `dev` branch, where all nineteen files live. The contrast matrix links
  the current WCAG 2.2 Understanding pages (`non-text-contrast.html`, `focus-appearance.html`), and the v2.5 notes
  link the Overview page instead of a file that never existed. Local addresses (`localhost`, `127.0.0.1`) in published
  docs always render as code, never as links.
- **Search descriptions and titles.** 117 pages had a description outside 120–160 characters and 5 had a title over 60
  characters. Each now has its own description, written at its source (front matter, `site/scripts/split-docs.mjs`,
  `site/scripts/publication-map.mjs` or the sync scripts), and `site/scripts/check-seo.mjs` fails the build on any
  indexable page outside those limits, not only on translated and landing pages.
- **Current product version.** Pages that named SpaceWorks 0.12.0 as the current app (motion catalogue, release policy,
  versioning, changelog format, delivery) now say Space Works 1.0; historical records keep 0.12.0.
- **Heading anchors.** The screen-reader label of heading links ("Section titled …") is now in Japanese, Chinese, Hindi
  and Indonesian too (`site/src/content/i18n/`), and it no longer appears in the Markdown copies or in `llms-full.txt`
  and `llms-small.txt`.
- **No layout shift on the logo page.** Every logo master on the Logo page, and the logo in the web starter, has an
  intrinsic `width` and `height` (read from the SVG `viewBox` at build time).

