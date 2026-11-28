// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
import { satteri } from '@astrojs/markdown-satteri';
import { readFileSync } from 'node:fs';
import { baseLinksPlugin } from './src/plugins/base-links.mjs';
import { splitItems } from './scripts/split-docs.mjs';
import { publicationItems } from './scripts/publication-map.mjs';
import { base, astroBase, origin } from './scripts/site-base.mjs';
import { siteName, siteDescription, repo, structuredData } from './scripts/seo.mjs';
import { beaconHead } from './scripts/analytics.mjs';

// Served by Cloudflare Workers at the root of https://system.spaceworkslabs.tech; scripts/site-base.mjs decides the
// address. Astro's own sitemap is written as sitemap-index.xml and sitemap-0.xml; scripts/write-sitemap.mjs replaces
// them with one /sitemap.xml that carries each page's last-updated date.
const site = origin;
const tokens = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
const ogImage = `${site}${base}/kit/icons/og-1200x630.png`;

export default defineConfig({
  site,
  base: astroBase,
  markdown: { processor: satteri({ hastPlugins: [baseLinksPlugin(base)] }) },
  // "What's new in 0.12.0" became "What's new in v2.0" (decision 382); old links land on the new page.
  // Astro does not prefix the base onto a redirect destination, so it is written out.
  redirects: { '/whats-new': `${base}/whats-new-v2/` },
  integrations: [
    starlight({
      title: siteName,
      description: siteDescription,
      logo: {
        light: './src/assets/kit/lockup-horizontal.svg',
        dark: './src/assets/kit/lockup-horizontal-reversed.svg',
        replacesTitle: true,
      },
      favicon: '/kit/icons/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'sitemap', href: `${base}/sitemap.xml` } },
        { tag: 'link', attrs: { rel: 'icon', href: `${base}/favicon.ico`, sizes: '16x16 32x32 192x192' } },
        { tag: 'link', attrs: { rel: 'icon', href: `${base}/kit/icons/icon-192.png`, sizes: '192x192', type: 'image/png' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${base}/kit/icons/icon-180.png` } },
        { tag: 'link', attrs: { rel: 'manifest', href: `${base}/site.webmanifest` } },
        // The two faces above the fold load with the HTML instead of after the stylesheet is parsed.
        ...['Outfit-Variable', 'Gilroy-ExtraBold'].map((font) => ({
          tag: 'link', attrs: { rel: 'preload', href: `${base}/kit/fonts/${font}.woff2`, as: 'font', type: 'font/woff2', crossorigin: '' },
        })),
        { tag: 'meta', attrs: { name: 'theme-color', content: '#FFF4E8', media: '(prefers-color-scheme: light)' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#000000', media: '(prefers-color-scheme: dark)' } },
        { tag: 'meta', attrs: { property: 'og:image', content: ogImage } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: siteName } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: ogImage } },
        { tag: 'script', attrs: { type: 'application/ld+json' }, content: structuredData(`${site}${base}/`) },
        ...beaconHead,
      ],
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      editLink: { baseUrl: `${repo}/edit/main/site/` },
      lastUpdated: true,
      disable404Route: true,
      routeMiddleware: './src/routeData.ts',
      customCss: [
        './src/styles/fonts.css',
        './src/styles/generated/tokens.css',
        './src/styles/generated/tokens-scope.css',
        './src/styles/generated/box-open.css',
        './src/styles/generated/theme-reveal.css',
        './src/styles/custom.css',
        './src/styles/kit.css',
      ],
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        SiteTitle: './src/components/SiteTitle.astro',
      },
      expressiveCode: {
        themes: ['github-light', 'github-dark'],
        styleOverrides: {
          borderRadius: '10px',
          borderColor: 'var(--sl-color-hairline)',
          codeBackground: ({ theme }) => (theme.type === 'dark' ? tokens.dark.panel : tokens.light.panel),
          frames: { shadowColor: 'transparent' },
        },
      },
      plugins: [
        starlightLinksValidator(),
        // /llms.txt, /llms-full.txt and /llms-small.txt: the docs as plain Markdown for AI answer engines.
        starlightLlmsTxt({
          projectName: siteName,
          description: siteDescription,
          details:
            'This is the design system of SpaceWorks (https://spaceworkslabs.tech/), free, open-source, self-hosted makerspace management software from SpaceWorks Labs for makerspaces, fab labs, hardware startups and individual makers: inventory, equipment lending, machines, events and members.',
          promote: ['overview', 'makerspace-management'],
        }),
      ],
      // Design System v2.0 information architecture (decision 385): start, brand, foundations, motion, components,
      // content, rules, reference. Long docs are split into an overview plus parts (scripts/split-docs.mjs). Groups
      // start collapsed (the one holding the current page opens), so the whole map fits on one screen.
      sidebar: [
        {
          label: 'Start here',
          items: [{ label: 'Overview', link: '/overview/' }, ...publicationItems('Start here'), 'tokens/using-the-kit', 'makerspace-management', 'whats-new-v2'],
        },
        {
          label: 'Foundations',
          collapsed: true,
          items: [
            'foundations',
            'tokens/reference',
            ...publicationItems('Foundations').filter(item => item.slug !== 'foundations/accessibility'),
            ...splitItems('specs/ui-brand-spec', ['tokens', 'index-css']),
            'theming',
            ...splitItems('specs/ui-brand-spec', ['typography', 'shape-and-spacing', 'icons']),
            'foundations/accessibility',
          ],
        },
        {
          label: 'Motion',
          collapsed: true,
          items: [
            ...splitItems('motion/principles'),
            'motion/tokens',
            ...publicationItems('Motion'),
            'motion/kit',
            { label: 'Brand moments', items: ['motion/box-open', 'motion/theme-reveal', 'motion/delight'] },
            { label: 'Navigation', items: ['motion/route-transition', 'motion/page-enter', 'motion/scroll-reveal', 'motion/sidebar'] },
            { label: 'Layers', items: ['motion/overlays', 'motion/toast'] },
            { label: 'Feedback and state', items: ['motion/feedback', 'motion/skeleton', 'motion/collapse', 'motion/hover-press', 'motion/search'] },
            { label: 'Displays', items: ['motion/kiosk-display'] },
          ],
        },
        { label: 'Components', collapsed: true, items: publicationItems('Components') },
        {
          label: 'Patterns and layouts', collapsed: true,
          items: [...publicationItems('Patterns and layouts'), ...splitItems('specs/ux-patterns', ['patterns-shell-and-navigation', 'patterns-content-and-forms', 'patterns-auth-public-kiosk', 'layouts', 'layouts-settings-to-kiosk', 'quality-bar', 'adaptations'])],
        },
        {
          label: 'Product implementations',
          collapsed: true,
          items: [
            'ux/introduction',
            'ux/patterns',
            ...splitItems('specs/ui-brand-spec', ['interaction-states', 'status-pills']),
            'ux/gallery',
            {
              label: 'UX spec',
              collapsed: true,
              items: splitItems('specs/ux-patterns').filter((i) => !i.slug.endsWith('/interaction-and-microcopy')),
            },
            { label: 'Long-tail screens', collapsed: true, items: splitItems('specs/ux-long-tail-screens') },
          ],
        },
        {
          label: 'Content',
          collapsed: true,
          items: [...publicationItems('Content'), 'brand/voice', ...splitItems('specs/ux-patterns', ['interaction-and-microcopy'])],
        },
        {
          label: 'Product engineering rules',
          collapsed: true,
          items: [
            ...splitItems('rules'),
            { label: 'Pipelines and releases', items: splitItems('delivery') },
          ],
        },
        {
          label: 'Brand',
          collapsed: true,
          items: [
            'brand/introduction',
            'brand/logo',
            ...splitItems('specs/ui-brand-spec', ['logo-in-product']),
            'brand/colour',
            'brand/typography',
            'brand/graphics',
            'brand/mascot',
            'brand/guidelines',
          ],
        },
        {
          label: 'Resources and governance',
          collapsed: true,
          items: [
            'downloads',
            ...publicationItems('Resources and governance'),
            { label: 'Design decisions', collapsed: true, items: splitItems('decisions') },
            { label: 'Lessons learned', collapsed: true, items: splitItems('lessons-learned') },
            {
              label: 'UI brand spec',
              collapsed: true,
              items: [splitItems('specs/ui-brand-spec')[0], ...splitItems('specs/ui-brand-spec', ['migration', 'enforcement'])],
            },
            'ux/inspiration',
            'about/credits',
          ],
        },
      ],
    }),
  ],
});
