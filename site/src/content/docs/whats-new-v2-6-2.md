---
title: "What's new in v2.6.2"
description: "Design System v2.6.2 makes the pinned scroll story set will-change while it moves, and gives every site page its icons, web manifest and theme colour."
editUrl: https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/edit/main/docs/whats-new-v2.6.2.md
---

:::note[Source]
This page is published from [`docs/whats-new-v2.6.2.md`](https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/blob/main/docs/whats-new-v2.6.2.md). Edit it there.
:::


Design System **v2.6.2**, 28 November 2026. A patch to [v2.6.1](/whats-new-v2-6-1/): the pinned scroll story in
`motion/scroll-reveal` now follows its own rule, "`will-change` only while moving". No token, component, timing or
product-rule changes.

## Fixed

- **Icons on every page.** Documentation pages carried the favicon and the 192 px icon but no Apple touch icon, and
  no page linked a web app manifest or set a theme colour. Every page now links `icon-180.png` as the Apple touch icon
  and `/site.webmanifest` (name, the SVG, 192 px and 512 px icons, Warm Cream background), with a Warm Cream theme
  colour in light and black in dark, matching the Space Works website.

- **The hero no longer stutters while you scroll.** The `.sw-hub-seq[data-moving]` rule in `scroll-reveal.css` and
  `react/landing-scroll.css` had an empty body, and the plain-JS `scroll-reveal.js` never set `data-moving`. The scaled
  frame and the fading layers were repainted on every scroll frame instead of being composited. Measured on the Space
  Works website at 1440 x 900, frames over 33 ms during a scroll fell from 18 to 1 or 2, and the worst frame from 100 ms
  to about 33 ms.
- **The rule now does what it says.** It sets `will-change: transform, opacity` on the copy, stage, frame, reveal,
  backdrop and figure while the sequence moves, and drops it at rest.
- **The plain-JS port matches React.** `scroll-reveal.js` toggles `data-moving` while scroll progress is between 0 and 1,
  as `useScrollSequence.ts` already did. Reduced motion and narrow screens are unchanged: the sequence never starts.

- **Previews.** The scroll-reveal reveal and pinned-hero previews are regenerated from the fixed sources.

## Upgrading

Move the submodule to v2.6.2. A product that set `data-moving` itself, or filled the empty rule in its own CSS, can
remove that workaround.

