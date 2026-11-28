---
description: Design System v2.6.1 is served only on Cloudflare at system.spaceworkslabs.tech, with one dated sitemap and a last-updated date on every page.
---

# What's new in v2.6.1

Design System **v2.6.1**, 28 November 2026 (decision DS-11). A patch to [v2.6](whats-new-v2.6.md): the site lives
only on Cloudflare at `https://system.spaceworkslabs.tech`, search engines get one sitemap with a date for every page,
and every page shows when it last changed. No token, component, motion or product-rule changes.

## Changed

- **One address.** The site is served by Cloudflare Workers Static Assets at the root of
  `https://system.spaceworkslabs.tech`. The GitHub Pages copy at `spaceworks-labs.github.io/SpaceWorks-Design-System/`
  is switched off: it named itself canonical and competed with system.spaceworkslabs.tech in search. Pull requests
  still build the whole site before anything reaches `main`. See [current rules](current-rules.md#cr-hosting-01).
- **One sitemap.** `/sitemap.xml` lists every page with its `<lastmod>`, in the same form as the Space Works website,
  and `robots.txt` points at it. The old `/sitemap-index.xml` and `/sitemap-0.xml` redirect to it (301), and the
  IndexNow submission after each deploy reads it.
- **workers.dev stays out of search.** The Worker's `workers.dev` and preview addresses still work for checks, and
  answer with `X-Robots-Tag: noindex`.
- **Brand guidelines v2.** The QR codes and printed addresses point at `system.spaceworkslabs.tech`.
- **Commands.** In `site/`: `npm run build`, `npm run preview` (the local Cloudflare runtime at
  `http://localhost:8787`), `npm run deploy` and `npm run indexnow`. The root is the default, so the `:cf` variants
  are gone.

## Fixed

- **Last updated on every page.** Pages published from a source at the repository root, most of the site, had no
  date: only 19 of 155 pages showed "Last updated" or carried `dateModified`. Each page now takes the date of its
  source's last commit.
- **Search descriptions.** Button, Checkbox, Link, Radio, Switch, the Feedback and Skeleton motion pages and the
  brand spec's Icons part had descriptions under 50 characters, and Sign-in, identity and outside services had one over 170.
  All are now full sentences that fit a search result.
- **One title per page.** The motion page for toasts is titled "Toast motion", so it no longer shares "Toast" with
  the component.
- **Downloads "Edit page" link.** It pointed at a generated file that is not in the repository; it now opens the
  script that writes the page.

## For products

Nothing to change in code. Replace links to `spaceworks-labs.github.io/SpaceWorks-Design-System/...` with the same
path on `https://system.spaceworkslabs.tech/`.
