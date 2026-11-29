---
title: Space Works compared with other design systems
description: How the Space Works Design System compares with Material, Carbon, Polaris, Atlassian, Primer and GOV.UK, and where to compare the Space Works software.
---

The **Space Works Design System** is an open-source design system (AGPL-3.0-or-later) made for one family of
products: [Space Works](https://spaceworkslabs.tech/), free makerspace, hackerspace and fab lab management software.
It ships design tokens for web, Android and iOS, two equal light and dark themes, named components, a motion kit and
the product rules every Space Works repository follows. This page compares it with six well-known public design
systems, and points to [spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/) for comparisons of the
software itself.

## How does it compare with other design systems?

| Design system | Owner | Code licence | Platforms | Design tokens | Dark theme |
| --- | --- | --- | --- | --- | --- |
| **Space Works Design System** | Space Works | AGPL-3.0-or-later | Web (CSS, Tailwind preset), Android (Compose), iOS (SwiftUI) | CSS custom properties, JSON and native exports with checksums | Yes, light and dark are equal themes |
| [Material Design 3](https://m3.material.io/) | Google | Apache-2.0 | Android (Jetpack Compose), Flutter; Android Views, web and iOS libraries in maintenance mode | Yes: reference, system and component tokens | Yes |
| [Carbon](https://carbondesignsystem.com/) | IBM | Apache-2.0 | React, Web Components | Yes: Sass variables and CSS custom properties | Yes: g90 and g100 themes |
| [Polaris](https://polaris.shopify.com/) | Shopify | MIT-based licence limited to the Shopify ecosystem | React, for apps in the Shopify admin | Yes: JSON, CSS custom properties, JS | No full dark theme |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | Apache-2.0 packages; system licence limited to Atlassian apps | React | Yes: CSS custom properties | Yes |
| [Primer](https://primer.style/) | GitHub | MIT | React, CSS, Rails ViewComponents | Yes: JSON built to CSS custom properties | Yes, plus dimmed and high-contrast |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | UK Government Digital Service | MIT (code), OGL-3.0 (docs) | HTML, CSS and JavaScript with Nunjucks | Sass variables and CSS custom properties | No |

**When to use which:** pick Material, Carbon, Primer or GOV.UK if you are building in their ecosystems or want a large
general-purpose library. Polaris and the Atlassian Design System are licensed for apps inside Shopify and Atlassian
products. Pick the Space Works Design System if you are building for makerspaces, hackerspaces, fab labs or tool
libraries, or extending [Space Works](https://spaceworkslabs.tech/). It already holds the patterns those products need:
QR check-out, equipment and machine status pills, kiosk displays and staff consoles.

## What makes the Space Works Design System different?

- **Made for shared workshops.** Its [UX patterns](/ux/introduction/) cover lending desks, machine queues, kiosks
  and member areas, the screens a makerspace runs on.
- **Web and native from one token source.** One set of [design tokens](/tokens/reference/) exports to CSS, JSON,
  Tailwind, Jetpack Compose and SwiftUI, with SHA-256 checksums on every [download](/downloads/).
- **Light and dark are equals.** Warm Cream and solid black are both complete themes with checked text pairs
  ([theming](/theming/)).
- **Rules, not suggestions.** The [product engineering rules](/rules/) cover accessibility, releases, analytics and
  language for every repository.
- **Copyleft.** AGPL-3.0-or-later keeps improvements open.

## How does Space Works compare with other makerspace software?

The Space Works software is compared on its own website, with sources and dates for every product. Each link opens
the comparison on [spaceworkslabs.tech](https://spaceworkslabs.tech/compare/):

| Product | What it focuses on | Comparison |
| --- | --- | --- |
| Fabman | Hosted makerspace management with machine access hardware | [Fabman alternative](https://spaceworkslabs.tech/compare/fabman-alternative/) |
| Fab Manager | Open-source fab lab management software | [Fab Manager alternative](https://spaceworkslabs.tech/compare/fab-manager-alternative/) |
| MemberMatters | Open-source membership, billing and access control for makerspaces | [MemberMatters alternative](https://spaceworkslabs.tech/compare/membermatters-alternative/) |
| Recursion | Hosted makerspace platform with access control hardware | [Recursion alternative](https://spaceworkslabs.tech/compare/recursion-alternative/) |
| MakerOps | Hosted operations software for makerspaces and academic labs | [MakerOps alternative](https://spaceworkslabs.tech/compare/makerops-alternative/) |
| Nexudus | Hosted coworking and flexible workspace platform | [Nexudus alternative](https://spaceworkslabs.tech/compare/nexudus-alternative/) |
| Spacebring | Coworking and shared space software with a makerspace edition | [Spacebring alternative](https://spaceworkslabs.tech/compare/spacebring-alternative/) |
| Skedda | Hosted desk, room and space booking | [Skedda alternative](https://spaceworkslabs.tech/compare/skedda-alternative/) |
| Zipper | Hosted studio and makerspace booking | [Zipper alternative](https://spaceworkslabs.tech/compare/zipper-alternative/) |
| myTurn | Hosted lending library, rental and asset tracking | [myTurn alternative](https://spaceworkslabs.tech/compare/myturn-alternative/) |
| Lend Engine | Hosted software for lending libraries | [Lend Engine alternative](https://spaceworkslabs.tech/compare/lend-engine-alternative/) |
| Patio | Hosted rental and lending for tool libraries | [Patio alternative](https://spaceworkslabs.tech/compare/patio-alternative/) |
| ItemTally | Hosted inventory and equipment checkout | [ItemTally alternative](https://spaceworkslabs.tech/compare/itemtally-alternative/) |
| Snipe-IT | Open-source IT asset management | [Snipe-IT alternative](https://spaceworkslabs.tech/compare/snipe-it-alternative/) |
| Wild Apricot | Hosted membership management for associations | [Wild Apricot alternative](https://spaceworkslabs.tech/compare/wild-apricot-alternative/) |

Guides by need: [open-source makerspace software](https://spaceworkslabs.tech/compare/open-source-makerspace-software/),
[makerspace management software](https://spaceworkslabs.tech/compare/makerspace-management-software/),
[fab lab software](https://spaceworkslabs.tech/compare/fab-lab-software/) and
[tool library software](https://spaceworkslabs.tech/compare/tool-library-software/).

<!-- faq -->
## Frequently asked questions

### Is the Space Works Design System free to use?

Yes. The Space Works Design System is open source under AGPL-3.0-or-later, with tokens, components, fonts, logos and motion files free to download from GitHub and this site.

### Can I use the Space Works Design System instead of Material Design?

You can if you are building makerspace, hackerspace, fab lab or tool library software, or extending Space Works. For a general-purpose app inside the Android ecosystem, Material Design 3 has a much larger component library.

### What is the best open-source makerspace management software?

Space Works is a free, open-source, self-hosted option that covers inventory and QR tool lending, machines and 3D printing, events, bookings and memberships in one install. The Space Works website compares it with Fabman, Fab Manager, MemberMatters, Nexudus, myTurn and others, with sources.

### Where can I compare Space Works with Fabman or Nexudus?

On spaceworkslabs.tech/compare, which has a sourced, dated page for each product, including Fabman, Nexudus, Skedda, myTurn, Lend Engine, Snipe-IT and Wild Apricot.

## Method

Space Works wrote this page, so read it with that in mind. On 29 November 2026 we read each design system's official
website and source repository for its owner, licence, platforms, tokens and themes. Licences and platforms change, so
check each project's own pages before you decide.
