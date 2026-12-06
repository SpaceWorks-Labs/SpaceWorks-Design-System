---
title: "What's new in v2.7.4"
description: "Design System v2.7.4 retires the makerspace management and TinkerSpace pages and redirects them to the Space Works website, which owns those terms."
editUrl: https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/edit/main/docs/whats-new-v2.7.4.md
---

:::note[Source]
This page is published from [`docs/whats-new-v2.7.4.md`](https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/blob/main/docs/whats-new-v2.7.4.md). Edit it there.
:::


Design System **v2.7.4**, 6 December 2026. A patch to [v2.7.3](/whats-new-v2-7-3/). No token, component or motion
changes.

## Changed

- **The software's search terms stay on the website.** The "Makerspace, hackerspace and fab lab management software"
  page and the "TinkerSpace Kochi, Kerala's first hackerspace" page, each in English and ten languages, competed in
  Google with [spaceworkslabs.tech](https://spaceworkslabs.tech/) for the software's own search terms. They are
  retired (decision DS-16), and their addresses redirect permanently (`site/worker.js`):
  - `/makerspace-management/` to the website's
    [makerspace management software guide](https://spaceworkslabs.tech/guides/makerspace-management-software/);
  - `/<language>/makerspace-management/` to the website's home page in that language, for example
    [spaceworkslabs.tech/es/](https://spaceworkslabs.tech/es/);
  - `/tinkerspace/` and `/<language>/tinkerspace/` to the website's
    [TinkerSpace page](https://spaceworkslabs.tech/tinkerspace/).

  The same holds without the trailing slash and for the old Markdown copies (`index.md`).
- **Landing page.** The "Built at TinkerSpace" section and the footer link to the website's TinkerSpace page; the
  footer's makerspace software link is gone, since "Space Works software" already leads to the website.
- **Navigation and metadata.** The two pages leave the sidebar and the promoted part of `llms.txt`, and the site's
  keywords keep to the design system.
- **One place for the website's address.** `site/scripts/product-site.mjs` holds it, so `site/worker.js` can use it;
  `site/scripts/locales.mjs` passes it on as before.
- **Comparison FAQ.** The design-system comparison no longer answers "What is the best open-source makerspace
  management software?" in any language; the next question already sends readers to the website's comparisons.
- **Redirects keep their query string**, so campaign tags such as `utm_source` reach the website.

