# React copies

> **Current rule (v2.8.0, 2026-12-27):** the mascot is now Woku, the workshop goblin ([DS-17](../../../docs/decisions.md#ds-17--woku-the-workshop-goblin-replaces-patch)). Read Woku for Patch below: `NotFoundPatch` is `NotFoundWoku`, `PatchMoment` is `WokuMoment`, `patch.css` is `woku.css`, `sw-patch-*` classes are `sw-woku-*`, `/brand/patch/patch-walk-*` is `/brand/woku/woku-walk-*`, and paw prints are boot prints. Sizes, timing and behaviour are unchanged.

> **Current rule (v2.0.1, 2026-11-13):** These reference copies now include decision-399 motion fixes and token-derived timing; the retained “unmodified copies” description below is historical. App-only dependencies still need host adapters. Use the [family flow contract](../README.md#flow-contract-decision-399); see [current rules](../../../docs/current-rules.md#cr-motion-01).

Unmodified copies of the app files for this family (SpaceWorks 0.12.0; paths are relative to `frontend/src/`). They are reference code: they import app modules, Lingui (`t`) and Tailwind utility classes, so swap those for your own, or use the framework-free CSS one folder up, which is all the motion needs.

| File | App path | Imports to provide or replace |
|---|---|---|
| `LogoDelight.tsx` | `components/delight/LogoDelight.tsx` | `./DelightProvider` |
| `logoUnfold.css` | `components/delight/logoUnfold.css` | none |
| `NotFoundPatch.tsx` | `components/delight/NotFoundPatch.tsx` | `lucide-react`, `../../lib/theme`, `./DelightProvider` |
| `PatchMoment.tsx` | `components/delight/PatchMoment.tsx` | `../../lib/theme`, `./NotFoundPatch`, `./DelightProvider` |
| `patch.css` | `components/delight/patch.css` | none |
| `Companion.tsx` | `components/delight/Companion.tsx` | `@lingui/core/macro`, `./Artwork`, `./DelightProvider` |
| `HolographicCard.tsx` | `features/members/wallet/HolographicCard.tsx` | `@lingui/core/macro`, `../../../components/delight/DelightProvider`, `./api`, `./CardFaces` |
