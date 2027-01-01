---
description: Design System 3.0.0 makes Woku the only mascot, adds the product documentation standard and lists what a product must change when moving from 2.7.2.
---

# What's new in v3.0

Design System **v3.0.0**, 1 January 2027 (decision DS-19). The first release since [v2.7.2](whats-new-v2.7.2.md).
It is a major release because every `mascot/patch*` path is gone. **Tokens, components and motion timing are
unchanged.**

Versions 2.7.3, 2.7.4 and 2.8.0 were recorded in `VERSION` but never tagged or released on their own, so a product
moving from v2.7.2 gets all of them here.

## What is new since v2.7.2

### Woku is the mascot (from 2.8.0)

- **Woku replaces Patch.** A small, grumpy, helpful workshop goblin in a lime hard hat and a dark green cape
  (decision DS-17). See the [mascot README](../mascot/README.md).
- **Many files from one 3D model.** The hero, an icon, four views, eight expressions, twelve poses named after the
  moment they are for, fourteen animated loops and the walk in both directions, each for light and dark surfaces,
  with editable `.blend` files, `.glb` files and the scripts that build him.
- **Where he shows.** The 404 page, the brand guidelines (pages and PDF) and the reference delight parts.

### Three fixes to Woku (new in 3.0.0)

- **`woku.css` no longer stops the rest of your app.** Its reduced-motion block was written for every element on the
  page (`*`); it now reaches Woku only.
- **The 404 pet stands in a still pose under reduced motion.** `NotFoundWoku` showed walk frame 0; it now shows the
  lost-page pose, as the mascot rules say. `WokuMoment` does the same: a still pose (welcome, or lost-page), never a
  walk frame.
- **Known limit, to be fixed in 3.0.1.** `delight.css` and the other motion families still write their reduced-motion
  block for every element (`*`), so copying one stops the other animations of a page for people who ask for less motion.
- **The 512 px pose stills have a source.** They are `mascot/poses/<name>-512.webp` and
  `mascot/dark/poses/<name>-512.webp`; before, they existed only among the site's thumbnails.

### Three mascot rules (new in 3.0.0, DS-20)

- **Woku never blames.** The `overdue` pose and the `angry` expression and loop are not for product screens.
- **A message needs words.** A pose that says something, such as "your tool", stands only beside words saying the same.
- **Long motion can stop.** An animation longer than five seconds can be paused, or stops by itself.

### Every product's docs follow one standard (new in 3.0.0)

- **Rule 12.7** says what every product's `/docs` contains, except for the native apps, which have no docs of their
  own. See [product rules §12.7](product-rules.md#127-product-documentation-what-every-products-docs-contains-every-product-except-the-native-apps).
- **A new page, [Product documentation standard](docs-standard.md)**, gives the page tree, the feature page and role
  manual templates, the generated references, the viewer checklist and the tests.
- **New-feature checklist** item 16 asks whether a change updates the product docs (decision DS-18).

### The design-system site (from 2.7.3 and 2.7.4)

- Untranslated pages in other languages redirect permanently to the English page instead of being published
  `noindex`, and Markdown copies name their HTML page as canonical ([2.7.3](whats-new-v2.7.3.md)).
- The makerspace management and TinkerSpace pages are retired and redirect to the Space Works website
  ([2.7.4](whats-new-v2.7.4.md)).
- Page titles and descriptions, source links and heading anchors are corrected.
- The README gallery is captured again from the current site.

## What a product must change

| If the product uses | In v2.7.2 | Change it to |
|---|---|---|
| The still picture | `mascot/patch.png`, `mascot/patch.webp` | `mascot/woku.png` or `mascot/woku.webp` |
| The idle animation | `mascot/patch-animated.webp` | the loop for the moment, for example `mascot/loops/grumpy.webp` |
| The walk, right and left | `mascot/walk/patch-walk-animated.webp`, `mascot/walk-left/patch-walk-left-animated.webp` | `mascot/walk/woku-walk-right-animated.webp`, `mascot/walk/woku-walk-left-animated.webp` |
| The walk sprite sheets | `/brand/patch/patch-walk-right.webp`, `-dark.webp` (and the left pair) | `/brand/woku/woku-walk-right.webp`, `-dark.webp`, copied from `mascot/walk/` and `mascot/dark/walk/` |
| Dark surfaces | `mascot/dark/...` | `mascot/dark/...`, with the new names |
| Single frames, `compressed/`, `original/`, `concept/` | `mascot/frames/`, `mascot/compressed/`, `mascot/original/`, `mascot/concept/` | removed. Use the poses, expressions, loops and walk sheets |
| SVG or SVGZ files of the mascot | `mascot/compressed/*.svg`, `*.svgz` | none. Use the WebP or PNG, or render the size you need from `mascot/3d/` |
| The reference React parts | `NotFoundPatch`, `PatchMoment`, `patch.css` | `NotFoundWoku`, `WokuMoment`, `woku.css` |
| Their class and attribute names | `sw-patch-*`, `data-patch-moment`, `data-patch-pet`, the `PATCH` export | `sw-woku-*`, `data-woku-moment`, `data-woku-pet`, the `WOKU` export |
| Alt text and on-screen copy | "Patch", a wolf | "Woku", a goblin; describe the picture you show |
| A copy of `woku.css` | its reduced-motion block also stopped every other animation | copy the new file. If your app relied on that block, add your own global reduced-motion rule |
| A copy of `NotFoundWoku` | walk frame 0 under reduced motion | the still pose: copy `mascot/poses/lost-page-512.webp` to `/brand/woku/woku-lost-page.webp` and the `dark/` one to `woku-lost-page-dark.webp` |
| `poses/overdue`, `expressions/angry` or `loops/angry` on a screen | allowed, overdue to the borrower | remove it; say it in words |
| A pose with no words beside it, or a loop that never stops | not stated | add words that say the same; stop the loop within five seconds or add a pause control |
| A copy of `WokuMoment` | walk frame 0 under reduced motion | a still pose: copy `mascot/poses/welcome-512.webp` to `/brand/woku/woku-welcome.webp` and the `dark/` one to `woku-welcome-dark.webp` |
| A link to a retired design-system page | `/makerspace-management/`, `/tinkerspace/` | nothing breaks: they redirect to the Space Works website |

The walk sheets keep the same shape (eight 256 × 176 frames, eyes shut on frame 6), so the sizes and timing of a
walking pet stay as they are.

Also do this, though nothing breaks without it: compare the product's `/docs` with rule 12.7 and add the missing
pages, generated references and tests.

## Moving and going back

Pin the `v3.0.0` tag, work through the table, then search the product for `patch` to find anything left (HTTP
`PATCH` and patch releases are unrelated). The v2.7.2 tag keeps every old file, so a product that is not ready stays
pinned there. Under [versioning and support](releases/versioning.md), the v2 line keeps critical accessibility,
security and consumption fixes until at least 13 November 2027.
