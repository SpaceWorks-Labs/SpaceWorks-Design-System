---
description: Design System v2.7.2 closes six dependency security alerts in the site build and refreshes the README gallery with TinkerSpace, Compared and Malayalam.
---

# What's new in v2.7.2

Design System **v2.7.2**, 29 November 2026. A patch to [v2.7.1](whats-new-v2.7.1.md). No token, component or motion
changes.

## Security

- **Site dependencies.** Astro 7.4.13 and sharp 0.35.5, with postcss-selector-parser pinned to 6.1.6, close the six
  Dependabot alerts on the site build (three high, two moderate, one low). `npm audit` reports no vulnerabilities.

## Changed

- **README gallery.** All 60 site captures are refreshed in both themes at desktop and phone widths, with new rows for
  TinkerSpace, Compared and the Malayalam landing page (`scripts/capture-site-screenshots.mjs`).
