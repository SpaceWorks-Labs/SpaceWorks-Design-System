// Localisation guard (decision DS-14), run by `npm run build` through check:integration. Every language's landing
// strings have exactly the shape of English (keys, nesting, list lengths, placeholders), every translated docs page
// has a real English source, its front matter and the FAQ marker where English has one, and every language has its
// built landing page. Fails the build on any finding.
import { fileURLToPath } from 'node:url';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { LOCALES } from './locales.mjs';

const site = fileURLToPath(new URL('../', import.meta.url));
const docs = join(site, 'src/content/docs');
const failures = [];
const read = (p) => readFileSync(p, 'utf8');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const shape = (o) => JSON.stringify(o, (_, v) => (typeof v === 'string' ? (v.match(/\{\w+\}/g) || []).sort().join('') : v));
const front = (s) => s.match(/^---\n([\s\S]*?)\n---\n/)?.[1] || '';
const field = (fm, key) => fm.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.replace(/^["']|["']$/g, '').trim() || '';
const cjk = (code) => ['ja', 'zh'].includes(code);
const fits = (text, code, min, max) => text.length >= (cjk(code) ? Math.min(min, 50) : min) && text.length <= max;

const en = JSON.parse(read(join(site, 'src/i18n/landing/en.json')));
for (const { code } of LOCALES) {
  const file = join(site, 'src/i18n/landing', `${code}.json`);
  if (!existsSync(file)) { failures.push(`${code}: no src/i18n/landing/${code}.json`); continue; }
  const t = JSON.parse(read(file));
  if (shape(t) !== shape(en)) failures.push(`${code}.json: shape or placeholders differ from en.json`);
  const empty = JSON.stringify(t, (k, v) => (typeof v === 'string' && !v.trim() ? '\u0000' : v)).includes('\u0000');
  if (empty) failures.push(`${code}.json: an empty string`);
  if (!fits(t.meta.title, code, 30, 60)) failures.push(`${code}.json: meta.title is ${t.meta.title.length} characters (30-60)`);
  if (!fits(t.meta.description, code, 120, 160)) failures.push(`${code}.json: meta.description is ${t.meta.description.length} characters (120-160)`);
  if (existsSync(join(site, 'dist')) && !existsSync(join(site, 'dist', code, 'index.html'))) failures.push(`${code}: landing page not built`);

  const dir = join(docs, code);
  if (!existsSync(dir)) { failures.push(`${code}: no translated docs in src/content/docs/${code}/`); continue; }
  for (const page of walk(dir).filter((f) => /\.mdx?$/.test(f))) {
    const rel = relative(dir, page);
    const source = join(docs, rel);
    if (!existsSync(source)) { failures.push(`${code}/${rel}: no English source`); continue; }
    const text = read(page), fm = front(text);
    const title = field(fm, 'title'), description = field(fm, 'description');
    if (!title || !description) failures.push(`${code}/${rel}: title or description missing`);
    if (title.length > 60) failures.push(`${code}/${rel}: title is ${title.length} characters (max 60)`);
    if (description && !fits(description, code, 120, 160)) failures.push(`${code}/${rel}: description is ${description.length} characters (120-160)`);
    if (read(source).includes('<!-- faq -->') !== text.includes('<!-- faq -->')) failures.push(`${code}/${rel}: FAQ marker differs from English`);
    for (const m of text.matchAll(/from '(\.[^']+)'/g)) if (!existsSync(join(page, '..', m[1]).replace(/\.astro$/, '.astro')) && !existsSync(join(page, '..', `${m[1]}.ts`))) failures.push(`${code}/${rel}: import not found ${m[1]}`);
  }
}

console.log(JSON.stringify({ i18nLocales: LOCALES.length, failures: failures.length }));
if (failures.length) {
  for (const f of failures) console.error(`check-i18n: ${f}`);
  process.exit(1);
}
