// SEO, GEO and AEO guard for the built site (run by `npm run build` through check:integration). It fails the build on
// regressions that cost indexing or AI citations, and warns on content issues that come from the source docs.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { base, origin } from './site-base.mjs';

const dist = new URL('../dist/', import.meta.url).pathname;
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

for (const page of pages) {
  const html = read(page);
  if (/http-equiv="refresh"/.test(html)) continue;
  const url = `${origin}${base}/${page.replace(/index\.html$/, '')}`;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!title) failures.push(`${page}: no <title>`);
  if (!description) failures.push(`${page}: no meta description`);
  if (canonical !== url) failures.push(`${page}: canonical ${canonical} is not ${url}`);
  if (!/property="og:image" content="https?:\/\//.test(html)) failures.push(`${page}: og:image missing or not absolute`);
  if (!listed.has(url)) failures.push(`${page}: not in the sitemap`);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => m[1]);
  if (!blocks.length) failures.push(`${page}: no JSON-LD`);
  for (const block of blocks) {
    try {
      const data = JSON.parse(block);
      if (!data['@context'] || !(data['@type'] || data['@graph'])) failures.push(`${page}: JSON-LD without @context or @type`);
      if (data['@type'] === 'FAQPage') {
        const visible = new Set([...html.matchAll(/<h3[^>]*>([^<]*)<\/h3>/g)].map((m) => m[1].replace(/&#39;|&#x27;/g, "'").trim()));
        for (const q of data.mainEntity) if (!visible.has(q.name)) failures.push(`${page}: FAQ question not on the page: ${q.name}`);
      }
    } catch {
      failures.push(`${page}: invalid JSON-LD`);
    }
  }
  if (title) titles.set(title, [...(titles.get(title) || []), page]);
  if (description && (description.length < 50 || description.length > 170)) warnings.push(`${page}: description is ${description.length} characters (aim for 50-170)`);
  const h1 = (html.replace(/\sdata-code="[^"]*"/g, '').match(/<h1[\s>]/g) || []).length; // code-copy buttons hold sample HTML
  if (h1 !== 1) warnings.push(`${page}: ${h1} <h1> elements`);
}
for (const [title, list] of titles) if (list.length > 1) warnings.push(`duplicate title "${title}": ${list.join(', ')}`);

const robots = existsSync(join(dist, 'robots.txt')) ? read('robots.txt') : '';
if (!robots.includes(`Sitemap: ${origin}${base}/sitemap.xml`)) failures.push('robots.txt does not point at the sitemap');
if (/^Disallow:\s*\/\s*$/m.test(robots)) failures.push('robots.txt blocks the whole site');
for (const file of ['llms.txt', 'llms-full.txt', 'llms-small.txt', 'sitemap.xml']) if (!existsSync(join(dist, file))) failures.push(`missing ${file}`);

for (const w of warnings) console.warn(`check-seo warning: ${w}`);
console.log(JSON.stringify({ seoPages: pages.length, sitemapUrls: listed.size, warnings: warnings.length, failures: failures.length }));
if (failures.length) {
  for (const f of failures) console.error(`check-seo: ${f}`);
  process.exit(1);
}
