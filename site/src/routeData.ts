// Search and answer-engine metadata for every docs page (decision DS-14), linked by @id to the site-wide graph in
// scripts/seo.mjs: a WebPage, a TechArticle naming the page, its sidebar section and when it last changed, a
// BreadcrumbList, and an FAQPage built from the page's `<!-- faq -->` section. It also owns the language signals:
// reciprocal hreflang only between real translations (scripts/locales.mjs), and English fallback pages in other
// languages are noindex with their canonical on the English page, so only real pages reach search and AI answers.
// Since v2.7.3 the fallback pages are not published (scripts/drop-fallbacks.mjs, decision DS-15): menus in another
// language link an untranslated page at its English address, and the old address redirects there (worker.js).
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';
import { byCode, versionsOf } from '../scripts/locales.mjs';
import { faqFromMarkdown, faqLd, ids } from '../scripts/seo.mjs';

type Entry = StarlightRouteData['sidebar'][number];
type Head = StarlightRouteData['head'][number];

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

const ld = (data: object): Head => ({ tag: 'script', attrs: { type: 'application/ld+json' }, content: JSON.stringify(data) });
const meta = (name: string, content: string): Head => ({ tag: 'meta', attrs: { name, content } });

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  if (context.url.pathname.endsWith('/404/') || context.url.pathname.endsWith('/404')) return;
  route.lastUpdated ??= sourceDate(route.editUrl);
  const site = context.site!;
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '');
  const abs = (path: string) => new URL(`${baseUrl}${path}`, site).href;
  const home = abs('/');
  const url = new URL(context.url.pathname, site).href;
  const locale = byCode(route.locale);
  const local = context.url.pathname.slice(baseUrl.length);
  const slug = route.locale ? local.replace(new RegExp(`^/${route.locale}(?=/)`), '') : local;
  const englishUrl = abs(slug);
  const { title, description } = route.entry.data;

  if (route.locale) {
    const prefix = `${baseUrl}/${route.locale}/`;
    const english = (href: string) => {
      if (!href.startsWith(prefix)) return href;
      const path = href.slice(prefix.length - 1);
      return versionsOf(path).some((v) => v.locale.code === route.locale) ? href : `${baseUrl}${path}`;
    };
    const relink = (entries: Entry[]) => entries.forEach((e) => (e.type === 'link' ? (e.href = english(e.href)) : relink(e.entries)));
    relink(route.sidebar);
    for (const link of [route.pagination.prev, route.pagination.next]) if (link) link.href = english(link.href);
  }

  // Starlight lists every locale as an alternate on every page; replace that with real translations only, and drop
  // its robots/og:locale defaults so each appears once.
  route.head = route.head.filter((h) => !(h.tag === 'link' && h.attrs?.rel === 'alternate' && h.attrs?.hreflang)
    && !(h.tag === 'meta' && (h.attrs?.name === 'robots' || h.attrs?.property === 'og:locale')));
  const canonical = route.head.find((h) => h.tag === 'link' && h.attrs?.rel === 'canonical');
  const ogUrl = route.head.find((h) => h.tag === 'meta' && h.attrs?.property === 'og:url');

  if (route.isFallback) {
    // An English page shown under /<code>/ because it is not translated yet: readers keep their language's menus,
    // search engines see one canonical English page.
    if (canonical?.attrs) canonical.attrs.href = englishUrl;
    if (ogUrl?.attrs) ogUrl.attrs.content = englishUrl;
    route.head.push(meta('robots', 'noindex, follow'));
    return;
  }

  const versions = versionsOf(slug);
  route.head.push(
    meta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
    { tag: 'meta', attrs: { property: 'og:locale', content: locale.og } },
    meta('twitter:title', title),
    ...(description ? [meta('twitter:description', description)] : []),
    { tag: 'link', attrs: { rel: 'alternate', type: 'text/markdown', title: 'This page as Markdown', href: `${context.url.pathname}index.md` } },
  );
  if (versions.length > 1) {
    route.head.push(
      ...versions.map((v) => ({ tag: 'link', attrs: { rel: 'alternate', hreflang: v.locale.hreflang, href: abs(v.path) } }) as Head),
      { tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: englishUrl } },
      ...versions.filter((v) => v.locale.code !== locale.code).map((v) => ({ tag: 'meta', attrs: { property: 'og:locale:alternate', content: v.locale.og } }) as Head),
    );
  }
  // Search results show about 60 characters: keep the page title whole and shorten the site name when it would not fit.
  const titleTag = route.head.find((h) => h.tag === 'title');
  if (titleTag && String(titleTag.content).length > 60) {
    titleTag.content = `${title} | Space Works`.length <= 60 ? `${title} | Space Works` : title;
  }

  const localHome = abs(locale.code ? `/${locale.code}/` : '/');
  const section = trail(route.sidebar)?.[0];
  const dateModified = route.lastUpdated?.toISOString();
  route.head.push(
    ld({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: title,
          description,
          inLanguage: locale.hreflang,
          isPartOf: { '@id': `${home}#website` },
          breadcrumb: { '@id': `${url}#breadcrumb` },
          dateModified,
          publisher: { '@id': ids.organization },
        },
        {
          '@type': 'TechArticle',
          '@id': `${url}#article`,
          headline: title.slice(0, 110),
          description,
          url,
          mainEntityOfPage: { '@id': `${url}#webpage` },
          inLanguage: locale.hreflang,
          articleSection: section,
          dateModified,
          image: `${home}kit/icons/og-1200x630.png`,
          isPartOf: { '@id': `${home}#website` },
          about: { '@id': `${home}#design-system` },
          author: { '@id': ids.organization },
          publisher: { '@id': ids.organization },
          ...(locale.code ? { translationOfWork: { '@id': `${englishUrl}#article` } } : {}),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${url}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Space Works Design System', item: localHome },
            { '@type': 'ListItem', position: 2, name: title, item: url },
          ],
        },
      ],
    }),
  );
  const faq = faqFromMarkdown(route.entry.body);
  if (faq.length) route.head.push(ld(faqLd(url, faq, locale.hreflang)));
});
