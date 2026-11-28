---
title: Makerspace management software
description: SpaceWorks is free, open-source, self-hosted makerspace management software for inventory, equipment lending, machines, events and members, built on this design system.
head:
  - tag: script
    attrs: { type: application/ld+json }
    content: '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is makerspace management software?","acceptedAnswer":{"@type":"Answer","text":"Makerspace management software runs the day-to-day operations of a shared workshop, fab lab, hackerspace or tool library in one place: what equipment exists, who may use or borrow it, what is booked, and what happened at each handover."}},{"@type":"Question","name":"Is SpaceWorks free?","acceptedAnswer":{"@type":"Answer","text":"Yes. SpaceWorks is open source under the AGPL-3.0-or-later licence and you host it yourself, so there is no licence fee. You pay only for the server and any outside services you connect."}},{"@type":"Question","name":"Can one SpaceWorks installation run several makerspaces?","acceptedAnswer":{"@type":"Answer","text":"Yes. One deployment can serve multiple makerspaces. Each has its own inventory, staff permissions, public pages, branding, machine types and enabled modules."}},{"@type":"Question","name":"How does SpaceWorks keep equipment loans accountable?","acceptedAnswer":{"@type":"Answer","text":"Reviewed handovers require an issue photo and QR scans of individually tracked equipment, and returns require a photo and notes. Evidence records and an append-only audit history keep the trail even after image files expire under the retention policy."}},{"@type":"Question","name":"How does the design system relate to SpaceWorks?","acceptedAnswer":{"@type":"Answer","text":"The Space Works Design System supplies the tokens, components, brand and UX rules that every SpaceWorks product uses on web, Android and iOS, so the software looks and behaves the same everywhere."}}]}'
---

**Makerspace management software** runs the day-to-day operations of a shared workshop, fab lab, hackerspace or
tool library in one place: what equipment exists, who may use or borrow it, what is booked, and what happened at
each handover. **SpaceWorks** is free, open-source, self-hosted makerspace management software from SpaceWorks
Labs, and this design system is the one it is built with.

- Website: [SpaceWorks](https://spaceworks-labs.github.io/SpaceWorks-Website/)
- Source code and installation guide: [SpaceWorks-Labs/SpaceWorks](https://github.com/SpaceWorks-Labs/SpaceWorks)
- Licence: AGPL-3.0-or-later. Stack: Django and React.

## What does SpaceWorks manage?

SpaceWorks answers four practical questions for a community: what equipment exists, what is available, who has
borrowed it, and what happened at each handover. Modules are switched on per makerspace.

| Area | What it covers |
| --- | --- |
| Inventory and lending | A public catalogue, equipment tracked by quantity or as individual units, requests, approval, QR handover, returns, direct handouts, stocktake and transfers |
| Machines | Machine types, status, operators, usage, maintenance, documents, service queues and consumables such as 3D printing filament |
| Events and spaces | Events and recurring series, registration, waitlists, attendance, certificates and space bookings |
| Members and organizations | Makerspace memberships, custom staff roles, optional profiles, organizations and scoped access |
| Operations | Audit history, notifications, reports, exports, retention and recovery tools |

## Who is it for?

SpaceWorks is for makerspaces, fab labs, hackerspaces, tool libraries, school and university labs, and community
workshops that lend equipment or share machines. One installation can serve several makerspaces, each with its own
inventory, staff permissions, public pages, branding, machine types and modules.

## How does SpaceWorks keep loans accountable?

Every handover leaves evidence. A reviewed loan cannot be issued without an issue photo, and individually tracked
equipment always needs its own QR scan. A return needs a photo and notes. Evidence records, QR scan records and an
append-only audit log keep the trail, even after image files expire under the configured retention policy.

Public visitors see only what a makerspace chooses to publish: no storage locations, box IDs, QR codes or other
people's borrowing history.

## How does the design system fit in?

Every SpaceWorks screen uses this design system: one set of [design tokens](/tokens/reference/) for colour, type,
spacing and motion, the [components](/components/), the [UX patterns](/ux/introduction/) and the
[product engineering rules](/rules/). That is why the web app, Android and iOS look and behave the same, in light
and dark themes, with [accessibility](/foundations/accessibility/) built in rather than added later.

## Frequently asked questions

### What is makerspace management software?

Software that runs the day-to-day operations of a shared workshop, fab lab, hackerspace or tool library in one
place: what equipment exists, who may use or borrow it, what is booked, and what happened at each handover.

### Is SpaceWorks free?

Yes. SpaceWorks is open source under the AGPL-3.0-or-later licence and you host it yourself, so there is no licence
fee. You pay only for the server and any outside services you connect.

### Can one SpaceWorks installation run several makerspaces?

Yes. One deployment can serve multiple makerspaces. Each has its own inventory, staff permissions, public pages,
branding, machine types and enabled modules.

### How does SpaceWorks keep equipment loans accountable?

Reviewed handovers require an issue photo and QR scans of individually tracked equipment, and returns require a
photo and notes. Evidence records and an append-only audit history keep the trail even after image files expire
under the retention policy.

### How does the design system relate to SpaceWorks?

The Space Works Design System supplies the tokens, components, brand and UX rules that every SpaceWorks product uses
on web, Android and iOS, so the software looks and behaves the same everywhere.

## Get started

Read the [installation guide in the SpaceWorks repository](https://github.com/SpaceWorks-Labs/SpaceWorks), then
[adopt the design system](/adoption/) for anything you build around it.
