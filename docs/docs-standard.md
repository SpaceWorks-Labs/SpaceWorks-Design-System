# Product documentation standard

The practical companion to [product rules §12.7](product-rules.md#127-product-documentation-what-every-products-docs-contains-every-product-except-the-native-apps) (decision DS-18, 1 January 2027; first drafted on 19 November 2026). The rule says what every product's `/docs` contains; this page shows how to build it: the page tree, the page templates, the generated references, the viewer and a checklist. It applies to every Space Works product except the native apps, which link to the SpaceWorks hub docs ([§12.5](product-rules.md#125-mobile-apps-have-no-landing-page-every-native-app)).

Where a page below says "generated", a script writes it from the code at build time and a test fails the build when the committed copy is stale. Nobody edits a generated block by hand.

## 1. Where the docs live

- **Sources:** Markdown in the product repository's `docs/` folder, one file per page, changed in the same pull request as the code ([§12](product-rules.md#12-testing-docs-and-release)).
- **Served:** by the product itself at `<domain>/docs` ([§12.1](product-rules.md#121-landing-page-and-feature-docs-every-project-except-the-native-apps)). No separate docs site, no `docs.<domain>`, no separate docs repository.
- **Built:** from this system's tokens, in both themes. The build also produces the search index and the generated references.
- **Examples to copy:** the SpaceWorks hub docs viewer and docs tree, and the Space Works Organization docs (`docs/features/*.md`, one page per feature area).

## 2. The page tree

This is the tree every product starts from. Rename the feature pages after your own catalogue; keep the section names and order.

```text
docs/
  README.md                      Docs home: search, one card per section, version, changelog link
  getting-started/
    owner.md                     Owner or admin: first sign-in, set-up steps, first member or item
    member.md                    Member or end user: sign in, the account, the first task
    operator.md                  Platform operator: install, first super-admin, first organisation
  features/
    <area>.md                    One page per feature area, same list as the features catalogue
    interconnections.md          What each event updates in other areas (also listed under Reference)
  manuals/
    <role>.md                    One manual per role the product defines
  running-it/
    choose-your-hosting.md       One-line install, VPS, cloud, split hosting, the free Cloudflare-fronted route
    configuration.md             How settings are layered; links to the environment reference
    backup-and-restore.md        What a backup holds, how to restore, how to test a restore
    updates-and-rollback.md      Update steps, what runs first (backup), how to go back
    security.md                  Overview: sign-in, roles, tenant isolation, secrets, audit
    monitoring-and-health.md     Health endpoints, logs, what to alert on
    troubleshooting.md           By symptom: what you see, why, what to do
  reference/
    audit-actions.md             GENERATED from the audit action registry
    environment-variables.md     GENERATED from the environment schema
    limits.md                    Sizes, counts, rates and timeouts, each with where it is enforced
    webhooks-and-internal.md     Every inbound webhook and internal endpoint and how it is verified
    api-guide.md                 Authentication, errors, pagination, links to OpenAPI, Swagger UI and ReDoc
    changelog.md                 RENDERED from CHANGELOG.md
    decisions.md                 The product's decision record
  privacy-and-data.md            What is stored and why, retention, export, erasure
  screenshots/<area>-light.webp, <area>-dark.webp   Captured by script
```

## 3. Feature page template

One page per feature area, in the same order as the features catalogue. The headings are fixed so readers and the tests can rely on them.

````markdown
---
title: <Area name>
area: <registry key from the features catalogue>
---

# <Area name>

One or two sentences: what it does for the person using it, in plain words.

## What it does

- The jobs this area covers, as short bullets.
- What it records (money, audit, files) when that matters.

## Who can use it

| Role | What they can do |
| --- | --- |
| Owner | Everything in this area. |
| <Role> | <Capability name>: <plain description>. |

Capabilities are named exactly as in the permission list. A person limited to one unit sees only that unit.

## Turn it on or off

Where the switch is (platform and, if different, per organisation), what is on by default, and what
happens when it is off: hidden menu items, refused requests, no reports, no jobs, and what is kept.

## Screenshots

![<What the screen shows>, light theme](../screenshots/<area>-light.webp)
![<What the screen shows>, dark theme](../screenshots/<area>-dark.webp)

## Related

- Links to the pages for areas this one feeds or reads from.

## API

Link to the area's section of the API reference, or write: "No public API."
````

Rules for the template:

- Every area in the features catalogue has exactly one page; a test compares the two lists.
- Screenshots come in a light and a dark file, with alt text that says what the screen shows. The viewer shows the one matching the reader's theme.
- Link to other areas by their page, never by repeating their text.

## 4. Role manual template

One manual per role the product defines. Where roles are custom (each organisation defines its own), write one manual per starter role and add a short page on reading the permission list. Each manual is checked against the permission list: every capability the role holds appears in the manual, and every task in the manual names a capability the role holds.

````markdown
---
title: <Role name>
role: <starter key or role id>
---

# <Role name> manual

Who this role is for, in one sentence, and what it cannot do.

## Your day in short

The three to five things this role does most often, each linked to the task below.

## Tasks

### <Task named after the result, for example "Approve a join request">

1. Where to go (menu path).
2. What to do, one action per step.
3. What you see afterwards, and what the member or visitor receives.

Needs: `<capability>`. If you cannot see it: ask an owner to check your role.

## What this role cannot do

The nearest things it is refused, and who can do them.
````

## 5. Reference pages

| Page | Source | Notes |
| --- | --- | --- |
| Audit action reference | Generated from the audit action registry | One row per action: name, what triggers it, what the entry records, who can read it. A new action without a description fails the build. |
| Environment variables | Generated from the environment schema | Name, purpose, default, required or optional, secret or not, where it is read. The same schema feeds `.env.example`, so they cannot differ. |
| Limits | Hand-written table, each row linked to the constant it comes from | Sizes, counts, rates and timeouts. A test that imports the constant keeps the number true. |
| Webhooks and internal endpoints | The route list, with how each is verified | Provider webhooks (signature and replay window), internal job endpoints (shared secret), health endpoints (public or not). No endpoint is listed without its verification. |
| API guide | The OpenAPI document | Authentication, typed errors, throttling with `Retry-After`, pagination; links to the OpenAPI file, Swagger UI and ReDoc ([§9](product-rules.md#9-api-and-mobile)). |
| Changelog | `CHANGELOG.md` | Rendered, never copied. Every version has an entry ([§12.4](product-rules.md#124-releases-are-version-based-every-product-and-repository)). |
| Decisions | The product's decision record | Newest first, with the reason. |
| Feature interconnections | Hand-written, checked against the code | For each event (for example "payment settled"), what it updates elsewhere and what happens when the other side is off. A Mermaid map of the same links is repeated here ([§12.6](product-rules.md#126-readme-gallery-features-dashboards-modules-and-connections-every-repository)). |
| Privacy and data | Hand-written, reviewed with the data model | What is stored, retention, export, erasure; money records are kept and anonymised, not deleted. |

## 6. Running it yourself

The operator pages answer one question each. Each starts with the shortest path (a command or a click) and then the detail.

- **Choose your hosting.** A comparison table of every way to run the product, self-hosting first: the one-line install, a single VPS, cloud services, split hosting (the app on your server and the website elsewhere), and the free Cloudflare-fronted route. Say what each needs and costs in plain words ([§2](product-rules.md#2-install-and-hosting)).
- **Configuration.** How settings are layered (environment, then database), what can be changed without a restart, and a link to the generated variable list.
- **Backups and restore.** What a backup contains (database and stored files), where it goes, how to restore it, and how to prove a restore works on a disposable copy ([§2.4](product-rules.md#24-backups-restore-upgrades)).
- **Updates and rollback.** The update command, that a backup runs first, what the migration does, and the exact steps to go back to the previous version.
- **Security overview.** Sign-in methods ([§15](product-rules.md#15-sign-in-and-identity)), roles, tenant isolation, secrets (write-only, encrypted), audit, and how to report a vulnerability.
- **Monitoring and health.** The health endpoints, where the logs are, and the three or four signals worth an alert.
- **Troubleshooting.** Organised by what the person sees: the symptom, the likely cause, the fix. Link the audit entry or log line that confirms it.

## 7. Viewer checklist

The viewer is the product's own, built from tokens. It is done when:

- the docs home shows a search box and a card per section;
- the sidebar groups match the sections of [§12.7](product-rules.md#127-product-documentation-what-every-products-docs-contains-every-product-except-the-native-apps), with `aria-current="page"` on the open page;
- each page has a table of contents, heading anchors, breadcrumbs, previous and next links and an "Edit this page" link to the file in the repository;
- Ctrl or Cmd plus K opens a search palette over an index built at build time; no file is read at run time;
- code blocks have a copy button and a language label; callouts exist for note, warning and tip;
- tables scroll sideways on a phone and never widen the page;
- screenshots swap with the theme;
- every target is at least 44 px, motion stops under reduced motion, and a page can be read with JavaScript off;
- the page passes the accessibility checks in both themes ([accessibility](accessibility.md)).

## 8. Screenshots

- One capture script per product, run against seeded demo data, producing `<area>-light.webp` and `<area>-dark.webp` at 1280 by 800 ([§12.6](product-rules.md#126-readme-gallery-features-dashboards-modules-and-connections-every-repository)). Nobody edits an image by hand.
- Sample names, emails and organisations follow [voice and content](voice-and-content.md): fictional, or the team's own with their consent. Never a customer's name, never real personal data.
- Look at every image before keeping it: populated rows, no empty state, no error, no stale palette.
- A page never links an image that does not exist. An area whose capture is out of date is left out and listed for recapture.

## 9. Tests

| Check | Fails the build when |
| --- | --- |
| Link checker | An internal link, anchor or image does not resolve. |
| Catalogue coverage | A feature area has no page, or a page has no area. |
| Role coverage | A role has no manual, or a capability appears in no manual. |
| Generated references | The audit list, environment table or capability lists differ from what the code produces. |
| Search index | A plan, internal note or handover file appears in it. |
| Determinism | Two builds of the same commit differ. |
| Screenshots | An image has no light or no dark file, or no alt text. |

## 10. Checklist for a feature change

Run this in the pull request that changes the code (it is item 16 of the [new-feature checklist](product-rules.md#new-feature-checklist)).

- [ ] The feature page exists or is updated, using the template in section 3.
- [ ] Role manuals mention the new task or capability; the role check passes.
- [ ] Generated references are regenerated: audit actions, environment variables, limits.
- [ ] Screenshots are recaptured in light and dark from seeded data.
- [ ] Related pages and the interconnections page are updated.
- [ ] The API link points at the new endpoints, or the page says "no public API".
- [ ] The privacy page is updated if new personal data is stored.
- [ ] The changelog entry is written in plain words.
- [ ] The link checker and the other tests in section 9 are green.
- [ ] Wording is British English, sentence case, with buttons named after their action.
