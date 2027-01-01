// Which repo docs are published as several pages, and where each page starts. Read by sync-split.mjs (to write the
// pages) and by astro.config.mjs (to build the sidebar), so the two can never disagree.
//
//   route   the overview page (the doc's intro + "On this topic"); parts live at <route>/<slug>/
//   start   the start of the heading text where the part begins (searched in order, after the previous part)
//   title   page title; leave it out to use the heading itself (the heading then becomes the page title)
//   label   short sidebar label
//   meta    the page's search description (120-160 characters); without it the page gets "<title>: <description>."
//   optional  the part is skipped (page and sidebar entry) while its heading is not in the source, for a section
//             another lane is still writing; every other start heading must exist or the build fails
// Keep the overview routes stable: other repos and old links point at them, and moved anchors are redirected.

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const decisionsIndex = (text, anchors, route) =>
  text.replace(/^\|\s*((?:SW|DS)-\d+)\s*\|/gm, (all, num) => {
    const key = [...anchors.keys()].find((k) => k.startsWith(`${route}#${num.toLowerCase()}--`));
    return key ? `| [${num}](${anchors.get(key)}) |` : all;
  });

export const SPLITS = [
  {
    file: 'docs/product-rules.md',
    route: 'rules',
    title: 'Space Works product rules',
    description: "The rules every Space Works product follows, from stack, modularity and tenancy to money, audit, accessibility, testing, CI/CD and sign-in.",
    parts: [
      { start: '1. Stack', slug: 'stack-and-install', title: 'Stack, install and hosting', label: 'Stack, install, hosting', description: 'the shared stack, the one-line install, VPS defaults, self-host versus managed, backups and upgrades' },
      { start: '3. Areas and modules', slug: 'structure', meta: "Space Works rules for areas, roles and code size: areas and modules that switch off cleanly, role-based views, and the file-size and modularity limits.", title: 'Areas, roles and code size', label: 'Areas, roles, code size', description: 'areas and modules, role-based views, and the file-size and modularity rules' },
      { start: '6. Money and payments', slug: 'money', meta: "Space Works money rules: record the debt first, integer minor units with currency, a permanent ledger, Stripe and Razorpay, and offline payments with receipts.", label: 'Money and payments', description: 'how charges, payments and the ledger are recorded' },
      { start: '7. Audit trails and logs', slug: 'audit-and-analytics', meta: "Space Works rules for audit trails, logs and analytics: append-only audit entries for every state change, structured logs and privacy-respecting analytics.", title: 'Audit trails, logs and analytics', label: 'Audit, logs, analytics', description: 'append-only audit, structured logs and privacy-respecting analytics' },
      { start: '9. API and mobile', slug: 'api-and-tenancy', meta: "Space Works rules for the API, mobile apps, tenancy and privacy: one documented API the apps share, tenant scoping of every list, and personal data.", title: 'API, mobile, tenancy and privacy', label: 'API, tenancy, privacy', description: 'the documented API the apps share, tenant scoping and personal data' },
      { start: '11. Language, accessibility', slug: 'accessibility', label: 'Accessibility and themes', description: 'plain language, the accessibility floor, light and dark themes, and motion' },
      { start: '12. Testing, docs and release', slug: 'testing-and-release', title: 'Testing, release, decisions and handover', label: 'Testing, release, handover', description: 'tests with every change, docs, releases, the decisions ledger and handover notes' },
      { start: '14. CI/CD pipeline', slug: 'ci-cd', meta: "The CI/CD pipeline every Space Works repository runs as GitHub Actions, stage by stage, so nothing reaches main or a user without passing its checks.", label: 'CI/CD pipeline', description: 'the pipeline every repository runs, stage by stage', optional: true },
      { start: '15. Sign-in and identity', slug: 'identity-and-services', title: 'Sign-in, identity and outside services', label: 'Sign-in and services', description: 'one list of sign-in methods, two-step sign-in and sessions, and one contract for email, SMS, push, chat and AI' },
      { start: 'New-feature checklist', slug: 'checklist', meta: "The Space Works new-feature checklist: areas, capabilities, audit entries, OpenAPI, tenancy, accessibility and tests to confirm before any feature ships.", label: 'New-feature checklist', description: 'the list to run before any new feature ships' },
    ],
  },
  {
    file: 'docs/delivery.md',
    route: 'delivery',
    description: "How every Space Works repository checks, versions and releases its work: the uniform pipeline rules, then how each kind of stack applies them.",
    parts: [
      { start: '2. Stack 1', slug: 'stacks', meta: "CI pipelines per Space Works stack: Django, DRF and React, Next.js and Prisma, Android, iOS and static sites, with their workflows and required checks.", title: 'Pipelines per stack', label: 'Pipelines per stack', description: 'Django and React, Next.js and Prisma, Android, iOS and static sites' },
      { start: '7. Checklist for a new repository', slug: 'status', meta: "The checklist for setting up a new Space Works repository, from branches and workflows to required checks, and the branch protection every repository uses.", title: 'New-repository checklist and branch protection', label: 'New-repository checklist', description: 'the checklist for a new repository and branch protection' },
    ],
  },
  {
    file: 'docs/motion.md',
    route: 'motion/principles',
    description: "How Space Works moves: the motion principles, which animation to use for each moment, the rules and tokens every animation follows, and the full catalogue.",
    parts: [
      { start: 'Which animation to use, where', slug: 'which-animation', meta: "Which Space Works animation to use where: a decision table from each interface moment, such as a page change or a toast, to its animation and template.", label: 'Which animation, where', description: 'the decision table: the moment, the animation and the template' },
      { start: 'Rules', slug: 'rules', meta: "Space Works motion rules and tokens: the rules every animation follows, from reduced motion and kiosk screens to exits, and the tokens each one reads.", title: 'Motion rules and tokens', label: 'Rules and tokens', description: 'the rules every animation follows and the tokens it reads' },
      { start: 'Catalogue', slug: 'catalogue', meta: "The Space Works motion catalogue: every animation in the app by group, with its timing and its reduced-motion and kiosk behaviour, and dark theme throughout.", title: 'Motion catalogue', label: 'Catalogue', description: 'every animation in the app by group, and dark theme on every page' },
    ],
  },
  {
    file: 'docs/lessons-learned.md',
    route: 'lessons-learned',
    description: "What the Space Works build got wrong and the rule each fix produced, mostly colour in light and dark, written so the other Space Works apps skip those mistakes.",
    parts: [
      { start: '1. Colour in light and dark', slug: 'colour', meta: "Colour lessons in light and dark from the Space Works build: surfaces, borders, text, accent, focus and status colours, each with problem, fix and rule.", label: 'Colour in light and dark', description: 'surfaces, borders, text, accent, focus and status colours' },
      { start: 'Charts', slug: 'colour-charts-brands-artwork', meta: "Colour lessons for charts, tenant brand colours, logos and illustrations in light and dark themes, each with the problem, the fix and the rule it gave.", title: 'Colour: charts, tenant colours and artwork', label: 'Charts, tenants, artwork', description: 'chart series, tenant brand colours, logos and illustrations' },
      { start: '2. Typography', slug: 'type-motion-components', meta: "Space Works lessons outside colour: licensed fonts and type roles, motion and reduced motion, and component behaviour, each with the rule it gave.", title: 'Typography, motion and components', label: 'Type, motion, components', description: 'the lessons outside colour' },
      { start: '5. Process', slug: 'process', meta: "Process lessons from Space Works: the checks that stop drift, notes for Android, iOS and sibling apps, and the five lessons that cost the most to learn.", title: 'Process, other apps and the five costliest lessons', label: 'Process and other apps', description: 'the process that stops drift, notes for Android, iOS and sibling apps, and the five lessons that cost the most' },
    ],
  },
  {
    file: 'docs/decisions.md',
    route: 'decisions',
    title: 'Design decisions',
    description: "Every decision that shapes how Space Works looks, moves and is built, each with its date and reason, indexed by SW and DS number and linked to its page.",
    overviewLabel: 'Index',
    linkIndex: decisionsIndex,
    parts: [
      { start: 'Decisions, newest first', slug: 'recent', title: 'Decisions SW-362 and later', label: 'SW-362 and later', description: 'the design system v2.0 decisions: motion templates, theming, rules, previews, charts and the brand book' },
      { start: 'SW-323', slug: 'sw-204-to-sw-323', meta: "Space Works design decisions SW-204 to SW-323: the dark theme, the box-open loader, fonts, the landing page and the UX reviews, each with its reason.", title: 'Decisions SW-204 to SW-323', label: 'SW-204 to SW-323', description: 'the dark theme, the loader, fonts, the landing page and the UX reviews' },
      { start: 'SW-168', slug: 'sw-12-to-sw-168', meta: "Space Works design decisions SW-12 to SW-168: the first mascot, the README banners, the delight effects and the brand-only theme, each with its reason.", title: 'Decisions SW-12 to SW-168', label: 'SW-12 to SW-168', description: 'the mascot, the README banners, delight effects and the brand-only theme' },
      { start: 'DS-10', slug: 'design-repo', meta: "Design-repository decisions (DS): the choices that belong only to the Space Works Design System repository, such as hosting, sign-in rules and analytics.", title: 'Design-repository decisions (DS)', label: 'Design repo (DS)', description: 'decisions that belong only to this repository' },
      { start: 'Superseded decisions', slug: 'superseded', meta: "Superseded Space Works design decisions: the decision chains that were replaced, why each one changed and the later decision that now applies instead.", label: 'Superseded', description: 'the decision chains that were replaced, and what replaced them' },
      { start: 'How to record a decision', slug: 'how-to-record', meta: "How to record a Space Works design decision: the entry template with number, date, decision and reason, written in the same change that makes it.", label: 'How to record one', description: 'the template for a new entry' },
    ],
  },
  {
    file: 'docs/ui-brand-spec.md',
    route: 'specs/ui-brand-spec',
    description: "How the Space Works brand becomes the product UI: the two binding sources, derivation rules for tokens, states, type, shape, logo and icons, and key decisions.",
    parts: [
      { start: 'A. Tokens', slug: 'tokens', meta: "Every Space Works UI token with its source in the brand guidelines, and the computed contrast of each text token against its backgrounds in both themes.", label: 'Token values and contrast', description: 'every token with its source, and the computed contrast of each text token' },
      { start: 'A.3 Paste-ready', slug: 'index-css', meta: "The paste-ready index.css token block for Space Works: every colour token as an sRGB triplet for :root and :root.dark, kept byte-exact for the contrast guard.", label: 'Paste-ready CSS', description: 'the complete index.css token block' },
      { start: 'B. Interaction states', slug: 'interaction-states', meta: "Space Works interaction states in the product: hover, active, focus, disabled and selected, with the token for each and the contrast it must keep.", label: 'Interaction states', description: 'hover, active, focus, disabled and selected' },
      { start: 'C. Status pills', slug: 'status-pills', meta: "Space Works status pills in the product: the pill families for each record state and their tested foreground and background pairs in light and dark.", label: 'Status pills', description: 'the status pill families and their tested pairs' },
      { start: 'D. Typography', slug: 'typography', meta: "Space Works type in the product: faces and roles, the self-hosted font CSS, the type-scale tokens for family and weight, and the font-mono decision.", label: 'Type in the product', description: 'faces and roles, self-hosted CSS, type-scale tokens and the mono decision' },
      { start: 'E. Shape', slug: 'shape-and-spacing', meta: "Space Works shape and spacing in the product: corner radii, borders, shadows, the spacing scale and motion values, each derived from the brand guidelines.", label: 'Shape, spacing, elevation', description: 'radii, borders, shadows, spacing and motion values' },
      { start: 'F. Logo', slug: 'logo-in-product', meta: "The Space Works logo in the product: exact extraction, current master exports, usage rules and minimum in-product sizes for the symbol and the lockup.", label: 'Logo in the product', description: 'master exports, usage and in-product sizes' },
      { start: 'G. Icons', slug: 'icons', meta: "Space Works iconography in the product: the 24 px grid and 2 px stroke, rendering sizes, accessible labels for icon-only buttons and where icons appear.", label: 'Iconography', description: 'the 24 px grid and 2 px stroke, rendering sizes, labels for icon-only buttons and where icons appear' },
      { start: 'H. Migration lists', slug: 'migration', meta: "Space Works UI migration lists: translucency bans, token renames, tenant branding changes and font changes that bring the product in line with the brand.", label: 'Migration lists', description: 'translucency bans, token renames, tenant branding and font changes' },
      { start: 'I. Contrast-guard', slug: 'enforcement', title: 'Contrast guard, fidelity checklist and open decisions', label: 'Guards and open decisions', description: 'the contrast-guard changes, the brand fidelity checklist and the owner decisions still open' },
    ],
  },
  {
    file: 'docs/ux-spec.md',
    route: 'specs/ux-patterns',
    description: "The Space Works UX spec: patterns P1–P30, layouts L1–L10, sidebar navigation, every core screen S1–S24 and the quality bar every screen must pass.",
    parts: [
      { start: '1. Pattern catalogue', slug: 'patterns-shell-and-navigation', title: 'Patterns: shell, headers and navigation', label: 'Patterns P1–P10', description: 'observed scale, app shell, page and detail headers, stat cards, callouts, list rows, tabs and pills' },
      { start: 'P11.', slug: 'patterns-content-and-forms', title: 'Patterns: buttons, cards, tables and forms', label: 'Patterns P11–P21', description: 'buttons, activity rail, key–value cards, tables, settings rows, empty states and forms' },
      { start: 'P22.', slug: 'patterns-auth-public-kiosk', title: 'Patterns: auth, public pages and kiosk', label: 'Patterns P22–P30', description: 'auth split screen, centred cards, account tabs, public pages, tickets, kiosk and undo' },
      { start: '1.31', slug: 'interaction-and-microcopy', meta: "The Space Works interaction model in summary and the microcopy style for labels, buttons, errors, confirmations and empty states, in plain words.", title: 'Interaction model and microcopy', label: 'Interaction and microcopy', description: 'the interaction model summary and the microcopy style' },
      { start: '1A. Reusable layouts', slug: 'layouts', meta: "Space Works layouts L1 to L4: the shared slot types, the AppShell, and the dashboard, list and detail layouts that every core screen composes from.", title: 'Layouts: slots, app shell, dashboard, list and detail', label: 'Layouts L1–L4', description: 'shared slot types, AppShell, dashboard, list and detail layouts' },
      { start: 'L5.', slug: 'layouts-settings-to-kiosk', meta: "Space Works layouts L5 to L10: settings, forms, guided flows, auth, public and kiosk, plus the map from every pattern to the layout that uses it.", title: 'Layouts: settings, forms, flows, auth, public and kiosk', label: 'Layouts L5–L10', description: 'the remaining layouts and the pattern-to-layout map' },
      { start: '2. Staff console sidebar IA', slug: 'sidebar-ia', meta: "The Space Works staff console sidebar: navigation rules, the sections and their order, collapse rules and how the sidebar works on narrow consoles.", label: 'Sidebar navigation', description: 'navigation rules, sections, collapse rules and narrow consoles' },
      { start: '3. Screen-by-screen spec', slug: 'screens-home-and-requests', meta: "Space Works screens S1 to S4: the dashboard, the requests list, request detail with issue and return, and direct handout, region by region.", title: 'Screens: home, requests and handout', label: 'Screens S1–S4', description: 'dashboard, requests, request detail with issue and return, direct handout' },
      { start: 'S5.', slug: 'screens-inventory-members-settings', meta: "Space Works screens S5 to S9: the inventory list and item page, members, staff and roles, and makerspace settings, region by region.", title: 'Screens: inventory, members and settings', label: 'Screens S5–S9', description: 'inventory list and item, members, staff and roles, makerspace settings' },
      { start: 'S10.', slug: 'screens-machines-events-reports', meta: "Space Works screens S10 to S15: machines, events, bookings, reports and the audit log, region by region, with their states and actions.", title: 'Screens: machines, events, bookings, reports and audit', label: 'Screens S10–S15', description: 'machines, events, bookings, reports and the audit log' },
      { start: 'S16.', slug: 'screens-member-and-public', meta: "Space Works screens S16 to S19: the member home, the public catalogue, and the public item and event pages, region by region, with their states.", title: 'Screens: member area and public pages', label: 'Screens S16–S19', description: 'member home, public catalogue, item and event pages' },
      { start: 'S20.', slug: 'screens-sign-in-kiosk-rest', title: 'Screens: sign-in, invitations, kiosk and the rest', label: 'Screens S20–S24', description: 'staff and member sign-in, invitations, kiosk and the remaining staff tabs' },
      { start: '4. UX quality bar', slug: 'quality-bar', meta: "The Space Works UX quality bar: the checks every routed screen must pass at review, covering composition, structure, lists, feedback, copy, access and devices.", title: 'UX quality bar: the checks every screen must pass', label: 'Quality bar', description: 'the checks every screen must pass' },
      { start: '5. Where the reference boards', slug: 'adaptations', meta: "Where the reference boards do not scale to Space Works, from dense tables and evidence capture to money and kiosk integrity, and the adaptation used instead.", title: 'Adaptations where the reference boards do not scale', label: 'Adaptations', description: 'where the reference boards do not scale, and what we do instead' },
      { start: '6. Items that need a decision', slug: 'open-items', meta: "Open items in the Space Works UX spec: the questions that still need an owner decision or real data before the affected screens can be built.", label: 'Open items', description: 'what still needs a decision or data' },
    ],
  },
  {
    file: 'docs/ux-screens-longtail.md',
    route: 'specs/ux-long-tail-screens',
    title: 'UX spec: every long-tail screen, batch by batch',
    description: "Every Space Works screen beyond the core set, batch by batch, each placed in one layout from the closed set, with states, copy structure and wireframes.",
    parts: [
      { start: '2. Batch A', slug: 'batch-a-money-and-stock', meta: "Long-tail batch A: the operational lists for payments, the ledger, stock transfers, stocktake, items to buy and items to be fixed, in the list layout.", title: 'Batch A: operational lists, money and stock', label: 'A1–A6: money and stock', description: 'payments, ledger, transfers, stocktake, to buy and to be fixed' },
      { start: 'A7.', slug: 'batch-a-everything-else', title: 'Batch A: notifications, logs, devices and catalogues', label: 'A7–A18: the rest', description: 'notifications, delivery logs, accountability, warranties, cards, devices, exports and catalogues' },
      { start: '3. Batch B', slug: 'batch-b-detail-and-editor', meta: "Long-tail batch B: the email template editor and the other detail and editor pages, each laid out in DetailLayout with its states and actions.", label: 'B: detail and editor', description: 'the email template editor and other detail pages' },
      { start: '4. Batch C', slug: 'batch-c-configuration', meta: "Long-tail batch C: settings screens in SettingsLayout, from API access, modules and platform settings to backups, organisations, member account and MFA.", label: 'C: configuration', description: 'settings screens in SettingsLayout' },
      { start: '5. Batch D', slug: 'batch-d-analytics', meta: "Long-tail batch D: read-only analytics in DashboardLayout, from the platform dashboard and usage limits to organisation analytics and the makerspace picker.", label: 'D: analytics', description: 'read-only dashboards' },
      { start: '6. Batch E', slug: 'batch-e-f-flows-and-gates', meta: "Long-tail batches E and F: guided flows such as bulk import, QR tools, tenant migration and password recovery, and the centred gate and system cards.", title: 'Batches E and F: flows, gates and system cards', label: 'E and F: flows, gates', description: 'guided flows and centred system cards' },
      { start: '8. Batch G', slug: 'batch-g-public', meta: "Long-tail batch G: the public pages in PublicLayout and the public detail pages in PublicDetailLayout, with their states and copy structure.", title: 'Batch G: public pages and public detail pages', label: 'G: public pages', description: 'public layouts and public detail pages' },
      { start: '9. Batch H', slug: 'batch-h-i-member-and-stations', meta: "Long-tail batches H and I: the member area tab bodies and the kiosk stations, each placed in one layout from the closed set with its states.", title: 'Batches H and I: member area and stations', label: 'H and I: member, stations', description: 'member area tab bodies and kiosk stations' },
      { start: '11. Layout gaps', slug: 'gaps-overlays-merges', meta: "Long-tail layout gaps and shared sections, overlays such as the command palette, job tray and shared dialogs, and the cross-cutting merges and moves.", title: 'Layout gaps, overlays and merges', label: 'Gaps, overlays, merges', description: 'shared sections, overlays and global chrome, and the cross-cutting merges' },
      { start: '14. Coverage table', slug: 'coverage', meta: "The long-tail coverage table: every Space Works screen beyond the core set, with its batch and the one layout from the closed set that it uses.", label: 'Coverage table', description: 'every screen, its batch and its layout' },
      { start: '15. Appendix', slug: 'appendix-batch-a', meta: "Wireframes and mobile notes for long-tail batch A: payments, ledger, stock transfers, stocktake, notifications, logs, devices, exports and catalogues.", title: 'Appendix: wireframes for batch A', label: 'Appendix: batch A', description: 'wireframes and mobile notes, batch A' },
      { start: 'Batch B', slug: 'appendix-batches-b-to-d', meta: "Wireframes and mobile notes for long-tail batches B to D: detail and editor pages, configuration screens in SettingsLayout and read-only analytics.", title: 'Appendix: wireframes for batches B to D', label: 'Appendix: B to D', description: 'wireframes and mobile notes, batches B, C and D' },
      { start: 'Batch E', slug: 'appendix-batches-e-to-i', meta: "Wireframes and mobile notes for long-tail batches E to I: guided flows, gates and system cards, public pages, member area tabs and kiosk stations.", title: 'Appendix: wireframes for batches E to I', label: 'Appendix: E to I', description: 'wireframes and mobile notes, batches E to I' },
    ],
  },
];

// The parts of a doc whose start heading is in the source now (optional parts may be missing; required ones must not).
export function presentParts(doc, root) {
  const path = join(root, doc.file);
  if (!existsSync(path)) return [];
  let fence = false;
  const heads = readFileSync(path, 'utf8').split(/\r?\n/).filter((line) => {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    return !fence && /^#{2,6}\s/.test(line);
  }).map((line) => line.replace(/^#+\s+/, '').replace(/`([^`]*)`/g, '$1').replace(/\*/g, '').trim());
  let from = 0;
  return doc.parts.filter((part) => {
    const at = heads.findIndex((h, i) => i >= from && h.startsWith(part.start));
    if (at < 0 && !part.optional) throw new Error(`split-docs: "${part.start}" not found in ${doc.file}`);
    if (at >= 0) from = at + 1;
    return at >= 0;
  });
}

const ROOT = fileURLToPath(new URL('../../', import.meta.url));

// Sidebar entries for one split doc: the overview, then each part (or a chosen subset, by slug).
export function splitItems(route, only) {
  const doc = SPLITS.find((d) => d.route === route);
  const present = presentParts(doc, ROOT);
  const parts = (only ? only.map((s) => doc.parts.find((p) => p.slug === s)) : doc.parts).filter((p) => present.includes(p));
  return [
    ...(only ? [] : [{ slug: doc.route, label: doc.overviewLabel ?? 'Overview' }]),
    ...parts.map((p) => ({ slug: `${doc.route}/${p.slug}`, label: p.label ?? p.title ?? p.start })),
  ];
}
