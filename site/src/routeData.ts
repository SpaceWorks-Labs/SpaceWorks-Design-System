// Answer-engine metadata for every docs page: a TechArticle that names the page, its section in the sidebar and when
// it last changed, linked by @id to the site-wide Organization and WebSite (scripts/seo.mjs).
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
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

// Pages generated from a source at the repository root are not in git themselves, so Starlight finds no date for them.
// Their "Edit page" link names the source; its last commit is when the page's content last changed (a source not
// committed yet, in a local build, uses the file's modified time).
const repoRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const sourceDate = (editUrl: URL | undefined) => {
  const file = editUrl?.pathname.match(/\/edit\/main\/(.+)$/)?.[1];
  if (!file) return;
  const path = `${repoRoot}/${decodeURI(file)}`;
  const git = ['log', '-1', '--format=%cI', '--', path];
  const date = execFileSync('git', git, { cwd: repoRoot, encoding: 'utf8' }).trim();
  return date ? new Date(date) : existsSync(path) ? statSync(path).mtime : undefined;
};

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  if (context.url.pathname.endsWith('/404/') || context.url.pathname.endsWith('/404')) return;
  route.lastUpdated ??= sourceDate(route.editUrl);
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
