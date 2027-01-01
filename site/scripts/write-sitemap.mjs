// Writes dist/sitemap.xml: one flat list of every indexable page with its <lastmod> and, for translated pages, its
// reciprocal hreflang alternates (decision DS-14), in place of Astro's
// sitemap-index.xml and sitemap-0.xml (removed here; _redirects sends both old addresses to /sitemap.xml).
// The date is the page's own dateModified (its source's last git commit, from src/routeData.ts); pages without one
// (the landing page) use the last commit of their src/pages file, or its modified time before it is committed.
// Run after `astro build`.
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { base, origin } from './site-base.mjs';
import { LOCALES, versionsOf } from './locales.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const astroSitemap = join(dist, 'sitemap-0.xml');
if (!existsSync(astroSitemap)) throw new Error('write-sitemap: dist/sitemap-0.xml is missing; run astro build first');
const urls = [...readFileSync(astroSitemap, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const gitDate = (file) => execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim()
  || (existsSync(file) ? statSync(file).mtime.toISOString() : '');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

const localeRe = new RegExp(`^(${LOCALES.map((l) => l.code).join('|')})(?=/|$)`);
const rows = urls.flatMap((url) => {
  const path = decodeURI(new URL(url).pathname).slice(base.length).replace(/^\/|\/$/g, '');
  const html = readFileSync(join(dist, path, 'index.html'), 'utf8');
  if (/<meta name="robots" content="noindex/.test(html)) return [];
  const lastmod = html.match(/"dateModified":"([^"]+)"/)?.[1] || gitDate(localeRe.test(path) ? 'src/i18n/landing' : 'src/components/Landing.astro');
  if (!lastmod) throw new Error(`write-sitemap: no last-updated date for ${url}`);
  const versions = versionsOf(path.replace(localeRe, '') || '/');
  const links = versions.length > 1
    ? [...versions.map((v) => `<xhtml:link rel="alternate" hreflang="${v.locale.hreflang}" href="${escape(`${origin}${base}${v.path}`)}"/>`),
      `<xhtml:link rel="alternate" hreflang="x-default" href="${escape(`${origin}${base}${versions[0].path}`)}"/>`].join('')
    : '';
  return [`<url><loc>${escape(url)}</loc><lastmod>${lastmod}</lastmod>${links}</url>`];
});
const xmlns = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="${xmlns}" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join('\n')}\n</urlset>\n`;
writeFileSync(join(dist, 'sitemap.xml'), xml);
for (const file of ['sitemap-index.xml', 'sitemap-0.xml']) rmSync(join(dist, file));
console.log(`write-sitemap: ${rows.length} URLs in ${origin}${base}/sitemap.xml`);
