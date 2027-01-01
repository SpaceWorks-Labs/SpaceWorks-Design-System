// Removes the English fallback pages Starlight builds under every other language (decision DS-15). They were noindex
// with an English canonical (DS-14), but Google still crawled about 1,500 of them through the language picker and
// reported each one as "Excluded by 'noindex' tag". Their addresses now redirect to the English page (worker.js), and
// src/routeData.ts links them at their English address. Run after write-sitemap.mjs and write-markdown.mjs.
import { fileURLToPath } from 'node:url';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import * as pagefind from 'pagefind';
import { LOCALES } from './locales.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const worker = readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const codes = LOCALES.map((l) => l.code).join('|');
if (!worker.includes(`/^\\/(${codes})(\\/(?!(?:${codes})\\/).+)$/`)) {
  throw new Error('drop-fallbacks: the languages in worker.js differ from scripts/locales.mjs');
}
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
// Each fallback moves to <aside>/<code>/<English path>, so the search index below files it under its English address.
// The aside sits next to dist, on the same filesystem, so the move is a rename.
const aside = mkdtempSync(fileURLToPath(new URL('../.fallbacks-', import.meta.url)));
let dropped = 0;
for (const { code } of LOCALES) {
  for (const file of walk(join(dist, code)).filter((f) => f.endsWith('.html'))) {
    if (!readFileSync(file, 'utf8').includes('<meta name="robots" content="noindex, follow"')) continue;
    const moved = join(aside, code, relative(join(dist, code), file));
    mkdirSync(dirname(moved), { recursive: true });
    renameSync(file, moved);
    dropped++;
    for (let dir = dirname(file); dir !== dist && !readdirSync(dir).length; dir = dirname(dir)) rmSync(dir, { recursive: true });
  }
}
// Starlight indexed the fallbacks for search during `astro build`. Index the published pages again, and each fallback
// under its English address: search in another language still finds English-only pages, and opens them directly.
rmSync(join(dist, 'pagefind'), { recursive: true, force: true });
const { index } = await pagefind.createIndex();
const { page_count, errors } = await index.addDirectory({ path: dist });
for (const { code } of LOCALES) errors.push(...(await index.addDirectory({ path: join(aside, code) })).errors);
const written = await index.writeFiles({ outputPath: join(dist, 'pagefind') });
await pagefind.close();
rmSync(aside, { recursive: true, force: true });
if (errors.length || written.errors.length) throw new Error(`drop-fallbacks: Pagefind failed: ${[...errors, ...written.errors].join('; ')}`);
console.log(`drop-fallbacks: search index rebuilt from ${page_count} pages and ${dropped} English pages in other languages`);
console.log(`drop-fallbacks: ${dropped} English fallback pages removed; their addresses redirect to English (worker.js)`);
