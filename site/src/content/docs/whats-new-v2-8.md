---
title: "What's new in v2.8"
description: "Design System v2.8 brings Woku, the 3D workshop goblin, as the new Space Works mascot, with poses, expressions, animations and 3D files. Patch is retired."
editUrl: https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/edit/main/docs/whats-new-v2.8.md
---

:::note[Source]
This page is published from [`docs/whats-new-v2.8.md`](https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/blob/main/docs/whats-new-v2.8.md). Edit it there.
:::


Design System **v2.8.0**, 27 December 2026. No token or component changes, and no motion timing changes.

## Changed

- **Woku is the mascot.** A small, grumpy, helpful workshop goblin in a lime hard hat and a dark green cape replaces
  Patch, the painted wolf (decision DS-17). See the [mascot README](/kit/mascot/README.md).
- **One 3D model, many files.** `mascot/` now has the hero, an icon, four views, eight expressions, twelve poses named
  after the moment they are for, fourteen animated loops and the walk in both directions, each for light and dark
  surfaces.
- **3D files.** `mascot/3d/` has editable `.blend` files, `.glb` files for the web and AR, and the scripts that build
  him, so a new pose or a poster-size picture is one command.
- **The 404 page** shows Woku shrugging.
- **The brand guidelines** introduce Woku on the mascot pages.

## Moving a product from Patch to Woku

Every `mascot/patch*` path is gone, so a product that follows this repository has to change its paths when it updates.

| Before | Now |
|---|---|
| `mascot/patch.png` | `mascot/woku.png` or `mascot/woku.webp` |
| `mascot/patch-animated.webp` | the loop for the moment, for example `mascot/loops/grumpy.webp` |
| `mascot/walk/patch-walk-animated.webp` | `mascot/walk/woku-walk-right-animated.webp` |
| `mascot/walk-left/patch-walk-left-animated.webp` | `mascot/walk/woku-walk-left-animated.webp` |
| `mascot/dark/...` | `mascot/dark/...`, with the new names |
| `/brand/patch/patch-walk-right.webp`, `-dark.webp` | `/brand/woku/woku-walk-right.webp`, `-dark.webp`, copied from `mascot/walk/` and `mascot/dark/walk/` |
| `NotFoundPatch`, `PatchMoment`, `patch.css`, `sw-patch-*` | `NotFoundWoku`, `WokuMoment`, `woku.css`, `sw-woku-*` |

The new walk sheets have the same shape as before (eight 256 × 176 frames, eyes shut on frame 6), so the pet's sizes and
timing stay as they are. There are no SVG versions: Woku is shaded 3D art, and a trace would lose the shading.

