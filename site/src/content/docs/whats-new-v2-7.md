---
title: "What's new in v2.7"
description: "Design System v2.7 brings the site to eleven languages and adds the website's search and answer-engine work, TinkerSpace and comparison pages."
editUrl: https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/edit/main/docs/whats-new-v2.7.md
---

:::note[Source]
This page is published from [`docs/whats-new-v2.7.md`](https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/blob/main/docs/whats-new-v2.7.md). Edit it there.
:::


Design System **v2.7.0**, 29 November 2026. A minor release on [v2.6.3](/whats-new-v2-6-3/). The design-system site
now has the same search, answer-engine and localisation work as the Space Works website (decision DS-14). No token,
component or motion changes.

## Added

- **Eleven languages.** The landing page and twelve core pages are in English, Spanish, Portuguese, French, German,
  Italian, Japanese, Simplified Chinese, Hindi, Indonesian and Malayalam. These are the same languages as
  [spaceworkslabs.tech](https://spaceworkslabs.tech/). Starlight's menus and search are localised on every page.
  Pages that are not translated yet show the English text under the language's address. They are `noindex`, with a
  canonical link to the English page, so search engines see one copy. A language switcher sits in the landing footer
  and the docs header, and nothing redirects automatically.
- **TinkerSpace.** A new page on TinkerSpace, the free 24/7 hackerspace run by TinkerHub in Kochi,
  Kerala. TinkerSpace uses Space Works for its inventory, tool lending and machine management. The page covers its
  facilities, programmes and funding, with sources.
  (Retired in v2.7.4, decision DS-16: its address now redirects to
  [the website's TinkerSpace page](https://spaceworkslabs.tech/tinkerspace/).)
- **Compared.** A new [comparison page](/compare/) sets the design system beside Material Design 3, Carbon, Polaris,
  the Atlassian Design System, Primer and the GOV.UK Design System. For the Space Works software it links to the
  sourced comparisons on [spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/).
- **The landing page** gains "Who it is for", "Built at TinkerSpace" and a questions-and-answers section.
- **Markdown copies.** Every indexable page has a Markdown copy at `<page>/index.md`, linked from its head. `llms.txt`
  lists the other languages and points to the website for everything about the software.

## Changed

- **One organisation across both domains.** The structured data uses the website's own identifiers for Space Works,
  its founder and TinkerSpace Kochi. It adds TinkerHub, `knowsAbout`, a WebPage, a breadcrumb and an FAQ (built from
  the visible questions) on every page, and reciprocal `hreflang` between real translations only.
- **Facts match the website.** Space Works runs across TinkerSpace at TinkerHub Kochi and TinkerHub Calicut for more
  than 1,000 members. The makerspace page and the FAQ no longer describe a "customized edition".
- **Search snippets.** Pages allow full snippets and large image previews. Titles longer than 60 characters drop the
  site name, and the core descriptions are 120 to 160 characters.
- **Headers.** The site sends Strict-Transport-Security, Permissions-Policy and Cross-Origin-Opener-Policy, and serves
  Markdown as `text/markdown`.
- **Guards.** `site/scripts/check-seo.mjs` now checks the robots meta, the Markdown copies, reciprocal `hreflang`, the
  English canonical on fallback pages, title and description lengths, and FAQ questions against the visible page. The
  new `site/scripts/check-i18n.mjs` checks that every language matches the English landing strings and has its
  translated pages.

