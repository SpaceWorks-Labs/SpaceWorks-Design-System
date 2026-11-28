---
title: Makerspace and fab lab management software
description: Free, open-source makerspace management software for makerspaces, fab labs, hardware startups and makers. Inventory, tool lending, machines, events and members.
head:
  - tag: script
    attrs: { type: application/ld+json }
    content: '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is makerspace management software?","acceptedAnswer":{"@type":"Answer","text":"Makerspace management software runs the day-to-day operations of a shared workshop, fab lab, hackerspace, hardware lab or tool library in one place: what equipment exists, who may use or borrow it, what is booked, and what happened at each handover."}},{"@type":"Question","name":"Is SpaceWorks free?","acceptedAnswer":{"@type":"Answer","text":"Yes. SpaceWorks is open source under the AGPL-3.0-or-later licence and you host it yourself, so there is no licence fee. You pay only for the server and any outside services you connect."}},{"@type":"Question","name":"Can fab labs, hardware startups and individual makers use SpaceWorks?","acceptedAnswer":{"@type":"Answer","text":"Yes. Fab labs use it for machines, service queues and member access; hardware startups use it to track prototyping equipment, components and who has which tool; individual makers can self-host it to keep an inventory of their own workshop and lend tools to friends."}},{"@type":"Question","name":"Which makerspaces use SpaceWorks?","acceptedAnswer":{"@type":"Answer","text":"TinkerSpace in Kochi, Kerala, India, the free 24/7 open makerspace run by the non-profit TinkerHub Foundation, runs a customized edition of SpaceWorks for its equipment lending and day-to-day operations."}},{"@type":"Question","name":"Who makes SpaceWorks?","acceptedAnswer":{"@type":"Answer","text":"SpaceWorks and the Space Works Design System are created by Shaan Shoukath (https://www.shaans.works), a backend engineer in Kochi and core organizer of Maker Faire Kochi, and are developed in the open by SpaceWorks Labs on GitHub."}},{"@type":"Question","name":"Can one SpaceWorks installation run several makerspaces?","acceptedAnswer":{"@type":"Answer","text":"Yes. One deployment can serve multiple makerspaces. Each has its own inventory, staff permissions, public pages, branding, machine types and enabled modules."}},{"@type":"Question","name":"How does SpaceWorks keep equipment loans accountable?","acceptedAnswer":{"@type":"Answer","text":"Reviewed handovers require an issue photo and QR scans of individually tracked equipment, and returns require a photo and notes. Evidence records and an append-only audit history keep the trail even after image files expire under the retention policy."}},{"@type":"Question","name":"Does SpaceWorks control door locks or machine power?","acceptedAnswer":{"@type":"Answer","text":"No. SpaceWorks manages inventory, loans, machines, events and members in software. Events use QR check-in at the door, but SpaceWorks does not drive door locks or machine interlocks; use dedicated access-control hardware for that."}},{"@type":"Question","name":"How does the design system relate to SpaceWorks?","acceptedAnswer":{"@type":"Answer","text":"The Space Works Design System supplies the tokens, components, brand and UX rules that every SpaceWorks product uses on web, Android and iOS, so the software looks and behaves the same everywhere."}}]}'
  - tag: script
    attrs: { type: application/ld+json }
    content: '{"@context":"https://schema.org","@type":"Organization","@id":"https://tinkerhub.org/tinkerspace#tinkerspace","name":"TinkerSpace","alternateName":"TinkerSpace Kochi","description":"A free makerspace in Kochi, open 24 hours a day, run by the non-profit TinkerHub Foundation. It runs a customized edition of SpaceWorks.","url":"https://tinkerhub.org/tinkerspace","sameAs":["https://www.linkedin.com/company/tinkerspacekochi"],"address":{"@type":"PostalAddress","streetAddress":"Seaport-Airport Road, Thrikkakara","addressLocality":"Kalamassery, Kochi","addressRegion":"Kerala","postalCode":"682022","addressCountry":"IN"},"parentOrganization":{"@type":"NGO","name":"TinkerHub Foundation","url":"https://tinkerhub.org/"}}'
---

**Makerspace management software** runs the day-to-day operations of a shared workshop, fab lab, hackerspace,
hardware lab or tool library in one place: what equipment exists, who may use or borrow it, what is booked, and what
happened at each handover. **SpaceWorks** is free, open-source, self-hosted makerspace management software from
SpaceWorks Labs, used by [TinkerSpace](https://tinkerhub.org/tinkerspace) in Kochi, and this design system is the one
it is built with.

- Website: [SpaceWorks](https://spaceworkslabs.tech/)
- Source code and installation guide: [SpaceWorks-Labs/SpaceWorks](https://github.com/SpaceWorks-Labs/SpaceWorks)
- Licence: AGPL-3.0-or-later. Stack: Django and React.

## What does SpaceWorks manage?

SpaceWorks answers four practical questions for a community: what equipment exists, what is available, who has
borrowed it, and what happened at each handover. Modules are switched on per makerspace.

| Area | What it covers |
| --- | --- |
| Inventory and tool lending | A public equipment catalogue, items tracked by quantity or as individual units, requests, approval, QR check-out and return, direct handouts, stocktake and transfers |
| Machines and 3D printing | Machine types, status, assigned operators, usage, maintenance, documents, service queues and consumables such as 3D printing filament |
| Events, workshops and spaces | Events and recurring series, registration, waitlists, QR check-in at the door, attendance certificates and space bookings |
| Members and organizations | Makerspace memberships, custom staff roles, optional profiles, organizations and scoped access |
| Operations | Audit history, notifications, reports, exports, retention and recovery tools |

## Who is it for?

- **Makerspaces and hackerspaces**: memberships, a public equipment catalogue, loans and events in one place.
- **Fab labs**: machine types, operators, maintenance, service queues and 3D printing consumables.
- **Hardware startups**: track prototyping equipment, components and test gear, and see who has which tool.
- **Individual makers**: self-host it to keep an inventory of your own workshop and lend tools to friends.
- **Tool libraries, school and university labs, and community workshops** that lend equipment or share machines.

One installation can serve several spaces, each with its own inventory, staff permissions, public pages, branding,
machine types and modules.

## Makerspace, fab lab, hackerspace: what is the difference?

- A **makerspace** is a shared community workshop where people use tools and machines they could not own alone.
- A **fab lab** (fabrication laboratory) is a makerspace built around digital fabrication machines such as laser
  cutters, CNC mills and 3D printers, often following the Fab Foundation's shared inventory.
- A **hackerspace** is a member-run space with an electronics and software focus.
- A **tool library** lends tools for use at home, the way a book library lends books.

All four need the same core: knowing what equipment exists, who may use it, and what happened when it changed hands.

## Where is SpaceWorks used?

[TinkerSpace](https://tinkerhub.org/tinkerspace) in Kalamassery, Kochi, Kerala, India, is a free makerspace open
24 hours a day, run by the non-profit [TinkerHub Foundation](https://tinkerhub.org/). It has 3D printers, electronics
workbenches, a maker station and GPU stations, and runs a
[customized edition of SpaceWorks](https://github.com/tinkerhub/SpaceWorks) for its equipment lending and
day-to-day operations.

## Who makes SpaceWorks?

SpaceWorks and this design system are created by [Shaan Shoukath](https://www.shaans.works)
([GitHub](https://github.com/Shaan-Shoukath)), a backend engineer in Kochi and core organizer of Maker Faire Kochi.
They are developed in the open by [SpaceWorks Labs](https://github.com/SpaceWorks-Labs).

## How does SpaceWorks keep loans accountable?

Every handover leaves evidence. A reviewed loan cannot be issued without an issue photo, and individually tracked
equipment always needs its own QR scan. A return needs a photo and notes. Evidence records, QR scan records and an
append-only audit log keep the trail, even after image files expire under the configured retention policy.

Public visitors see only what a makerspace chooses to publish: no storage locations, box IDs, QR codes or other
people's borrowing history.

## How to choose makerspace management software

Ask each vendor to walk one member through borrowing one tool, end to end, and check:

1. **Equipment**: can it track both bulk stock and individually numbered tools, with availability the public can see?
2. **Accountability**: is every check-out and return recorded with who, when and evidence?
3. **Machines**: does it handle machine status, maintenance and service queues, including 3D printing?
4. **Members and roles**: can you give staff exactly the permissions they need, per space?
5. **Hosting and data**: can you host it yourself and export your data?
6. **Hardware**: do you need door locks or machine interlocks? SpaceWorks does not drive them; pair it with
   dedicated access-control hardware if you do.

## How does the design system fit in?

Every SpaceWorks screen uses this design system: one set of [design tokens](/tokens/reference/) for colour, type,
spacing and motion, the [components](/components/), the [UX patterns](/ux/introduction/) and the
[product engineering rules](/rules/). That is why the web app, Android and iOS look and behave the same, in light
and dark themes, with [accessibility](/foundations/accessibility/) built in rather than added later.

## Frequently asked questions

### What is makerspace management software?

Makerspace management software runs the day-to-day operations of a shared workshop, fab lab, hackerspace, hardware lab or tool library in one place: what equipment exists, who may use or borrow it, what is booked, and what happened at each handover.

### Is SpaceWorks free?

Yes. SpaceWorks is open source under the AGPL-3.0-or-later licence and you host it yourself, so there is no licence fee. You pay only for the server and any outside services you connect.

### Can fab labs, hardware startups and individual makers use SpaceWorks?

Yes. Fab labs use it for machines, service queues and member access; hardware startups use it to track prototyping equipment, components and who has which tool; individual makers can self-host it to keep an inventory of their own workshop and lend tools to friends.

### Which makerspaces use SpaceWorks?

TinkerSpace in Kochi, Kerala, India, the free 24/7 open makerspace run by the non-profit TinkerHub Foundation, runs a customized edition of SpaceWorks for its equipment lending and day-to-day operations.

### Can one SpaceWorks installation run several makerspaces?

Yes. One deployment can serve multiple makerspaces. Each has its own inventory, staff permissions, public pages, branding, machine types and enabled modules.

### Who makes SpaceWorks?

SpaceWorks and the Space Works Design System are created by [Shaan Shoukath](https://www.shaans.works), a backend
engineer in Kochi and core organizer of Maker Faire Kochi, and are developed in the open by SpaceWorks Labs on GitHub.

### How does SpaceWorks keep equipment loans accountable?

Reviewed handovers require an issue photo and QR scans of individually tracked equipment, and returns require a photo and notes. Evidence records and an append-only audit history keep the trail even after image files expire under the retention policy.

### Does SpaceWorks control door locks or machine power?

No. SpaceWorks manages inventory, loans, machines, events and members in software. Events use QR check-in at the door, but SpaceWorks does not drive door locks or machine interlocks; use dedicated access-control hardware for that.

### How does the design system relate to SpaceWorks?

The Space Works Design System supplies the tokens, components, brand and UX rules that every SpaceWorks product uses on web, Android and iOS, so the software looks and behaves the same everywhere.

## Get started

Read the [installation guide in the SpaceWorks repository](https://github.com/SpaceWorks-Labs/SpaceWorks), then
[adopt the design system](/adoption/) for anything you build around it.
