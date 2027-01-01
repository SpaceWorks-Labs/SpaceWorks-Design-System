# React copies

> **Current rule (v3.0.0, 2027-01-01):** the mascot is Woku, the workshop goblin ([DS-17](../../../docs/decisions.md#ds-17--woku-the-workshop-goblin-replaces-patch)). The names below are his; what v2.7.2 called them is in [What's new in v3.0](../../../docs/whats-new-v3.0.md).

> **Current rule (v2.0.1, 2026-11-13):** These reference copies now include decision-399 motion fixes and token-derived timing; the retained “unmodified copies” description below is historical. App-only dependencies still need host adapters. Use the [family flow contract](../README.md#flow-contract-decision-399); see [current rules](../../../docs/current-rules.md#cr-motion-01).

> **Current rule (v3.0.0, 2027-01-01):** under reduced motion `NotFoundWoku` shows the still lost-page pose (`mascot/poses/lost-page-512.webp` and its `dark/` twin, served as `/brand/woku/woku-lost-page[-dark].webp`), and the reduced-motion block in `woku.css` reaches Woku only. `WokuMoment` shows a still pose too (`still="welcome"`, served as `/brand/woku/woku-welcome[-dark].webp` from `mascot/poses/welcome-512.webp` and its `dark/` twin, or `still="lostPage"`).

Unmodified copies of the app files for this family (SpaceWorks 0.12.0; paths are relative to `frontend/src/`). They are reference code: they import app modules, Lingui (`t`) and Tailwind utility classes, so swap those for your own, or use the framework-free CSS one folder up, which is all the motion needs.

| File | App path | Imports to provide or replace |
|---|---|---|
| `LogoDelight.tsx` | `components/delight/LogoDelight.tsx` | `./DelightProvider` |
| `logoUnfold.css` | `components/delight/logoUnfold.css` | none |
| `NotFoundWoku.tsx` | `components/delight/NotFoundWoku.tsx` | `lucide-react`, `../../lib/theme`, `./DelightProvider` |
| `WokuMoment.tsx` | `components/delight/WokuMoment.tsx` | `../../lib/theme`, `./NotFoundWoku`, `./DelightProvider` |
| `woku.css` | `components/delight/woku.css` | none |
| `Companion.tsx` | `components/delight/Companion.tsx` | `@lingui/core/macro`, `./Artwork`, `./DelightProvider` |
| `HolographicCard.tsx` | `features/members/wallet/HolographicCard.tsx` | `@lingui/core/macro`, `../../../components/delight/DelightProvider`, `./api`, `./CardFaces` |
