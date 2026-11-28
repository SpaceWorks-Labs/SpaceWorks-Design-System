// Answer-engine metadata for every docs page: a TechArticle that names the page, its section in the sidebar and when
// it last changed, linked by @id to the site-wide Organization and WebSite (scripts/seo.mjs).
import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';

type Entry = StarlightRouteData['sidebar'][number];

// The sidebar group labels that lead to the current page, outermost first.
const trail = (entries: Entry[], path: string[] = []): string[] | undefined => {
  for (const entry of entries) {
    if (entry.type === 'link') {
      if (entry.isCurrent) return path;
    } else {
      const found = trail(entry.entries, [...path, entry.label]);
      if (found) return found;
    }
  }
};

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  if (context.url.pathname.endsWith('/404/') || context.url.pathname.endsWith('/404')) return;
  const site = context.site!;
  const home = new URL(import.meta.env.BASE_URL, site).href;
  const url = new URL(context.url.pathname, site).href;
  const { title, description } = route.entry.data;
  route.head.push({
    tag: 'script',
    attrs: { type: 'application/ld+json' },
    content: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      inLanguage: 'en',
      articleSection: trail(route.sidebar)?.[0],
      dateModified: route.lastUpdated?.toISOString(),
      image: `${home}kit/icons/og-1200x630.png`,
      isPartOf: { '@id': `${home}#website` },
      publisher: { '@id': `${home}#organization` },
    }),
  });
});
