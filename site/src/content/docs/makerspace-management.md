---
title: Makerspace, hackerspace and fab lab management software
description: "Space Works is free, open-source software for makerspaces, hackerspaces and fab labs: inventory, tool lending, machines, events and members."
---

**Makerspace management software** runs the day-to-day operations of a shared workshop, hackerspace, fab lab,
hardware lab or tool library in one place: what equipment exists, who may use or borrow it, what is booked, and what
happened at each handover. **[Space Works](https://spaceworkslabs.tech/)** (also written SpaceWorks) is free,
open-source, self-hosted makerspace management software. [TinkerSpace](/tinkerspace/), Kerala's first hackerspace,
uses it for inventory and machine management, and this design system is what it is built with.

- Website, features and installation: [spaceworkslabs.tech](https://spaceworkslabs.tech/)
- Documentation: [spaceworkslabs.tech/docs](https://spaceworkslabs.tech/docs/)
- Source code: [SpaceWorks-Labs/SpaceWorks](https://github.com/SpaceWorks-Labs/SpaceWorks), AGPL-3.0-or-later

## What does Space Works manage?

Space Works answers four practical questions for a community: what equipment exists, what is available, who has
borrowed it, and what happened at each handover. Areas are switched on per space. The full feature list lives on the
[Space Works platform page](https://spaceworkslabs.tech/platform/).

| Area | What it covers |
| --- | --- |
| [Inventory and tool lending](https://spaceworkslabs.tech/platform/inventory/) | A public equipment catalogue, items tracked by quantity or as individual units, borrow requests, QR check-out and return with photo evidence, stocktake and transfers |
| [Machines and 3D printing](https://spaceworkslabs.tech/platform/machines/) | The machine registry, machine access granted by staff per machine, the job queue with 3D printing, consumables, sessions and maintenance |
| [Events and hackathons](https://spaceworkslabs.tech/platform/events/) | Events and series, registration and tickets, offline QR check-in, badges, certificates and hackathon judging |
| [Bookings](https://spaceworkslabs.tech/platform/bookings/) | Bookable rooms and resources, booking rules and public self-booking |
| [Members and accounts](https://spaceworkslabs.tech/platform/membership/) | One account per person, membership plans and renewals, member cards and staff roles |
| Operations | An append-only audit trail, notifications, reports, exports and retention |

## Who is it for?

- **Hackerspaces**: a public equipment catalogue, loans with evidence, machine access and events, run by the members.
- **Makerspaces**: memberships, tool lending, bookings and a shop in one place.
- **Fab labs**: the machine registry, operators, maintenance, the job queue and 3D printing consumables.
- **Tool libraries**: a lending catalogue with QR check-out and return.
- **School and university labs, hardware startups and personal workshops** that lend equipment or share machines.

One installation can serve several spaces, each with its own inventory, staff roles, public pages, settings and
areas.

## Makerspace, hackerspace, fab lab: what is the difference?

- A **makerspace** is a shared community workshop where people use tools and machines they could not own alone.
- A **hackerspace** (or hackspace) is a community-run space with a software and electronics focus, often open long
  hours and run by its members.
- A **fab lab** (fabrication laboratory) is a makerspace built around digital fabrication machines such as laser
  cutters, CNC mills and 3D printers, often following the Fab Foundation's shared inventory.
- A **tool library** lends tools for use at home, the way a book library lends books.

All four need the same core: knowing what equipment exists, who may use it, and what happened when it changed hands.

## Where is Space Works used?

[TinkerSpace](/tinkerspace/), the free 24/7 hackerspace run by the non-profit [TinkerHub](https://tinkerhub.org/) in
Kalamassery, Kochi, uses Space Works for its **inventory, tool lending and machine management**. Space Works was first
built and deployed there, and now runs across TinkerSpace at TinkerHub Kochi and TinkerHub Calicut for more than 1,000
members ([Space Works at TinkerSpace](https://spaceworkslabs.tech/tinkerspace/)).

## Who makes Space Works?

Space Works and this design system are made by a maker, [Shaan Shoukath](https://shaans.works/)
([GitHub](https://github.com/Shaan-Shoukath)), a backend engineer and solution architect in Kochi and a core organiser
of Maker Faire Kochi. They are developed in the open by [SpaceWorks Labs](https://github.com/SpaceWorks-Labs).

## How does Space Works keep loans accountable?

Every handover leaves evidence. Staff issue and take back each loan with a QR scan, a photo and a remark, and an
append-only audit trail keeps the record even after image files expire under the retention policy. Public visitors
see only what a space chooses to publish: no storage locations, QR codes or other people's borrowing history.

## How to choose makerspace management software

Ask each vendor to walk one member through borrowing one tool, end to end, and check:

1. **Equipment**: can it track both bulk stock and individually numbered tools, with availability the public can see?
2. **Accountability**: is every check-out and return recorded with who, when and evidence?
3. **Machines**: does it handle machine status, access, maintenance and job queues, including 3D printing?
4. **Members and roles**: can you give staff exactly the permissions they need, per space?
5. **Hosting and data**: can you host it yourself and export your data?
6. **Hardware**: do you need door locks or machine interlocks? Space Works ships no access hardware; its
   [connected devices](https://spaceworkslabs.tech/platform/devices/) area exposes a vendor-neutral Device Adapter API.

Sourced comparisons with Fabman, Fab Manager, MemberMatters, Nexudus, myTurn and others are on
[spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/); see also [Space Works compared](/compare/).

## How does the design system fit in?

Every Space Works screen uses this design system: one set of [design tokens](/tokens/reference/) for colour, type,
spacing and motion, the [components](/components/), the [UX patterns](/ux/introduction/) and the
[product engineering rules](/rules/). That is why the web app, Android and iOS look and behave the same, in light
and dark themes, with [accessibility](/foundations/accessibility/) built in rather than added later.

<!-- faq -->
## Frequently asked questions

### What is makerspace management software?

Makerspace management software runs the day-to-day operations of a shared workshop, hackerspace, fab lab, hardware lab or tool library in one place: what equipment exists, who may use or borrow it, what is booked, and what happened at each handover.

### What is the best software for a hackerspace?

Space Works is free, open-source, self-hosted software that suits hackerspaces: a public equipment catalogue, QR tool lending with photo evidence, machine access and 3D print queues, events and hackathons, and memberships in one install. Details are on spaceworkslabs.tech.

### Is Space Works free?

Yes. Space Works is open source under the AGPL-3.0-or-later licence and you host it yourself, so there is no licence fee. You pay only for the server and any outside services you connect.

### Which makerspaces use Space Works?

TinkerSpace, the free 24/7 hackerspace run by the non-profit TinkerHub in Kochi, Kerala, uses Space Works for its inventory, tool lending and machine management. It runs across TinkerSpace at TinkerHub Kochi and TinkerHub Calicut for more than 1,000 members.

### Can one Space Works installation run several makerspaces?

Yes. One installation can serve several spaces, each with its own inventory, staff roles, public pages, settings and areas.

### Who makes Space Works?

Space Works and the Space Works Design System are made by Shaan Shoukath, a maker and backend engineer in Kochi and a core organiser of Maker Faire Kochi, and are developed in the open by SpaceWorks Labs on GitHub.

### Does Space Works control door locks or machine power?

Space Works ships no door-lock or interlock hardware. It manages inventory, loans, machines, events and members in software, and its connected devices area exposes a vendor-neutral Device Adapter API for signed adapters.

### How does the design system relate to Space Works?

The Space Works Design System supplies the tokens, components, brand and UX rules that every Space Works product uses on web, Android and iOS, so the software looks and behaves the same everywhere.

## Get started

Install Space Works from [spaceworkslabs.tech](https://spaceworkslabs.tech/#install), then
[adopt the design system](/adoption/) for anything you build around it.
