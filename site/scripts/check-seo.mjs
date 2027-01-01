// SEO, GEO and AEO guard for the built site (run by `npm run build` through check:integration). It fails the build on
// regressions that cost indexing or AI citations, including title and description lengths, and warns on heading counts.
import { fileURLToPath } from 'node:url';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { base, origin } from './site-base.mjs';
import { LOCALES } from './locales.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const read = (p) => readFileSync(join(dist, p), 'utf8');
const failures = [];
const warnings = [];
const titles = new Map();

const sitemap = existsSync(join(dist, 'sitemap.xml')) ? read('sitemap.xml') : '';
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
if (lastmods.length !== listed.size) failures.push(`sitemap.xml: ${listed.size - lastmods.length} URLs without <lastmod>`);
for (const d of lastmods) if (Number.isNaN(Date.parse(d))) failures.push(`sitemap.xml: invalid <lastmod> ${d}`);
for (const url of listed) if (!url.startsWith(`${origin}${base}/`)) failures.push(`sitemap.xml: ${url} is not on ${origin}`);
const pages = walk(dist).filter((f) => f.endsWith('.html')).map((f) => relative(dist, f).replaceAll('\\', '/'))
  .filter((p) => !/^(kit|examples|pagefind)\//.test(p) && p !== '404.html');
const decode = (s) => s.replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
const localeRe = new RegExp(`^(${LOCALES.map((l) => l.code).join('|')})/`);
const alternatesOf = (html) => new Map([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
const urlOf = (page) => `${origin}${base}/${page.replace(/index\.html$/, '')}`;
const htmlOf = new Map(pages.map((p) => [urlOf(p), read(p)]));
let indexable = 0, fallbacks = 0;

for (const page of pages) {
  const html = htmlOf.get(urlOf(page));
  if (/http-equiv="refresh"/.test(html)) continue; // Astro redirect stubs
  const url = urlOf(page);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const robots = html.match(/<meta name="robots" content="([^"]+)"/g) || [];
  const alternates = alternatesOf(html);
  const translatedPage = localeRe.test(page);

  if (robots.some((r) => r.includes('noindex'))) {
    // An English page shown under another language: canonical on the English page, no hreflang, not in the sitemap.
    fallbacks++;
    if (!translatedPage) failures.push(`${page}: English page is noindex`);
    if (canonical !== url.replace(localeRe.test(page) ? new RegExp(`/(${LOCALES.map((l) => l.code).join('|')})/`) : /$^/, '/')) failures.push(`${page}: fallback canonical ${canonical} is not the English page`);
    if (alternates.size) failures.push(`${page}: fallback page lists hreflang alternates`);
    if (listed.has(url)) failures.push(`${page}: fallback page is in the sitemap`);
    continue;
  }
  indexable++;
  if (robots.length !== 1 || !/max-snippet:-1/.test(robots[0])) failures.push(`${page}: needs one robots meta with max-snippet:-1`);
  if (!title) failures.push(`${page}: no <title>`);
  if (!description) failures.push(`${page}: no meta description`);
  if (canonical !== url) failures.push(`${page}: canonical ${canonical} is not ${url}`);
  if (!/property="og:image" content="https?:\/\//.test(html)) failures.push(`${page}: og:image missing or not absolute`);
  if (!/<meta name="twitter:title"/.test(html)) failures.push(`${page}: no twitter:title`);
  if (!listed.has(url)) failures.push(`${page}: not in the sitemap`);
  if (!existsSync(join(dist, page.replace(/index\.html$/, 'index.md')))) failures.push(`${page}: no Markdown copy (index.md)`);
  if (!/<link rel="alternate" type="text\/markdown"/.test(html)) failures.push(`${page}: no Markdown alternate link`);
  if (!/<link rel="alternate" type="text\/plain"[^>]*llms\.txt/.test(html)) failures.push(`${page}: no llms.txt link`);
  // Reciprocal hreflang: every version lists every version, itself and x-default (the English page).
  if (translatedPage && !alternates.size) failures.push(`${page}: translated page without hreflang`);
  if (alternates.size) {
    if (![...alternates.values()].includes(url)) failures.push(`${page}: hreflang does not list itself`);
    if (!alternates.has('x-default')) failures.push(`${page}: hreflang without x-default`);
    for (const [lang, href] of alternates) {
      const other = htmlOf.get(href);
      if (!other) { failures.push(`${page}: hreflang ${lang} points at a missing page ${href}`); continue; }
      if (lang !== 'x-default' && ![...alternatesOf(other).values()].includes(url)) failures.push(`${page}: hreflang ${lang} is not reciprocal`);
    }
  }
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => m[1]);
  if (!blocks.length) failures.push(`${page}: no JSON-LD`);
  for (const block of blocks) {
    try {
      const data = JSON.parse(block);
      if (!data['@context'] || !(data['@type'] || data['@graph'])) failures.push(`${page}: JSON-LD without @context or @type`);
      if (data['@type'] === 'FAQPage') {
        const visible = new Set([...html.matchAll(/<h3[^>]*>([^<]*)<\/h3>/g)].map((m) => decode(m[1])));
        for (const q of data.mainEntity) if (!visible.has(q.name)) failures.push(`${page}: FAQ question not on the page: ${q.name}`);
        if (!data.mainEntity.length) failures.push(`${page}: empty FAQPage`);
      }
    } catch {
      failures.push(`${page}: invalid JSON-LD`);
    }
  }
  // Titles are unique within a language; a translation may keep the English title (hreflang ties them together).
  const lang = page.match(localeRe)?.[1] || 'en';
  if (title) titles.set(`${lang}\u0000${title}`, [...(titles.get(`${lang}\u0000${title}`) || []), page]);
  // Every indexable page must fit: 30-60 characters for the title, 120-160 for the description (50-160 in Japanese and
  // Chinese, which say more per character). Generated pages get theirs from the source front matter or the sync scripts.
  // (Until v2.7.3, 2026-12-03, only translated and landing pages failed here; the generated pages only warned.)
  const cjk = /^(ja|zh)\//.test(page);
  const titleText = title && decode(title), descriptionText = description && decode(description);
  if (titleText && (titleText.length < 30 || titleText.length > 60)) failures.push(`${page}: title is ${titleText.length} characters (30-60)`);
  if (descriptionText && (descriptionText.length < (cjk ? 50 : 120) || descriptionText.length > 160)) failures.push(`${page}: description is ${descriptionText.length} characters (120-160)`);
  const h1 = (html.replace(/\sdata-code="[^"]*"/g, '').match(/<h1[\s>]/g) || []).length; // code-copy buttons hold sample HTML
  if (h1 !== 1) warnings.push(`${page}: ${h1} <h1> elements`);
}
for (const [key, list] of titles) if (list.length > 1) failures.push(`duplicate title "${key.split('\u0000')[1]}": ${list.join(', ')}`);
const robots = existsSync(join(dist, 'robots.txt')) ? read('robots.txt') : '';
if (!robots.includes(`Sitemap: ${origin}${base}/sitemap.xml`)) failures.push('robots.txt does not point at the sitemap');
if (/^Disallow:\s*\/\s*$/m.test(robots)) failures.push('robots.txt blocks the whole site');
for (const file of ['llms.txt', 'llms-full.txt', 'llms-small.txt', 'sitemap.xml']) if (!existsSync(join(dist, file))) failures.push(`missing ${file}`);

for (const w of warnings) console.warn(`check-seo warning: ${w}`);
console.log(JSON.stringify({ seoPages: pages.length, indexable, fallbacks, sitemapUrls: listed.size, warnings: warnings.length, failures: failures.length }));
if (failures.length) {
  for (const f of failures) console.error(`check-seo: ${f}`);
  process.exit(1);
}
