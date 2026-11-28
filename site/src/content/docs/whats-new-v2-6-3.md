---
title: "What's new in v2.6.3"
description: "Design System v2.6.3 approves cookieless Cloudflare Web Analytics for the public sites and gives this site the website's crawler policy."
editUrl: https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/edit/main/docs/whats-new-v2.6.3.md
---

:::note[Source]
This page is published from [`docs/whats-new-v2.6.3.md`](https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System/blob/main/docs/whats-new-v2.6.3.md). Edit it there.
:::


Design System **v2.6.3**, 28 November 2026. A patch to [v2.6.2](/whats-new-v2-6-2/): the site's `robots.txt` follows
the same crawler policy as the Space Works website, and Cloudflare Web Analytics joins the analytics list for the two
public Cloudflare sites (decision DS-12). No token, component or motion changes.

## Changed

- **Cloudflare Web Analytics (DS-12).** The Space Works website and this site may load the cookieless Cloudflare Web
  Analytics beacon on every public page without a consent banner, as their one page-analytics provider. It is off
  until a public site token is set (`site/scripts/analytics.mjs`), and the CSP widens only for the Cloudflare Insights
  hosts. The website also loads Microsoft Clarity on every page without a banner, by the owner's decision. Product apps
  keep the consent rule. See [product rules §8](/rules/audit-and-analytics/#8-analytics) and
  [CR-ANALYTICS-01](/current-rules/#cr-analytics-01).

- **AI crawlers are named.** `robots.txt` lists the search, answer and agent crawlers of OpenAI (GPTBot, OAI-SearchBot,
  ChatGPT-User), Anthropic (ClaudeBot, Claude-SearchBot, Claude-User), Perplexity, Google-Extended, Applebot-Extended,
  Bingbot, Meta, Common Crawl, Amazon, DuckDuckGo and Mistral, so each one reads an explicit welcome.
- **Content signals match the website.** Every group carries `Content-Signal: search=yes, ai-input=yes, ai-train=yes`.
  The site used to leave training unstated.
- **Exclusions are unchanged.** Raw kit downloads (`/kit/`, except `/kit/icons/`), standalone examples and thumbnails
  stay out of indexes for every crawler, and the documentation stays the canonical entry point. A named group replaces
  the `*` group for that crawler, so each group repeats the rules.

