// The languages of the design system site (decision DS-14). English is the root locale; every other language has a
// translated landing page at /<code>/ and translated core pages under src/content/docs/<code>/. Pages without a
// translation are not published under the language: they redirect to English (DS-15, scripts/drop-fallbacks.mjs). The list matches the Space Works website.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

export const LOCALES = [
  { code: 'es', lang: 'es', hreflang: 'es', label: 'Español', og: 'es_ES' },
  { code: 'pt', lang: 'pt', hreflang: 'pt', label: 'Português', og: 'pt_BR' },
  { code: 'fr', lang: 'fr', hreflang: 'fr', label: 'Français', og: 'fr_FR' },
  { code: 'de', lang: 'de', hreflang: 'de', label: 'Deutsch', og: 'de_DE' },
  { code: 'it', lang: 'it', hreflang: 'it', label: 'Italiano', og: 'it_IT' },
  { code: 'ja', lang: 'ja', hreflang: 'ja', label: '日本語', og: 'ja_JP' },
  { code: 'zh', lang: 'zh-CN', hreflang: 'zh-Hans', label: '简体中文', og: 'zh_CN' },
  { code: 'hi', lang: 'hi', hreflang: 'hi', label: 'हिन्दी', og: 'hi_IN' },
  { code: 'id', lang: 'id', hreflang: 'id', label: 'Bahasa Indonesia', og: 'id_ID' },
  { code: 'ml', lang: 'ml', hreflang: 'ml', label: 'മലയാളം', og: 'ml_IN' },
];
export const ENGLISH = { code: '', lang: 'en', hreflang: 'en', label: 'English', og: 'en_GB' };
export const ALL = [ENGLISH, ...LOCALES];
export const byCode = (code) => ALL.find((l) => l.code === (code || '')) || ENGLISH;
// The product website, where everything about the software lives.
export const productSite = 'https://spaceworkslabs.tech/';
export const productUrl = (path = '', code = '') => `${productSite}${code ? `${code}/` : ''}${path}`;

// Slugs (without locale) that have a real translation, per locale, read from the docs folder. The landing page ('')
// is translated in every language.
// Inside the Astro build this module is bundled elsewhere, so the folder is found from the working directory too
// (site/ for npm scripts, the repository root for scripts/check-site-qa.mjs).
const docsDir = [new URL('../src/content/docs/', import.meta.url).pathname, join(process.cwd(), 'src/content/docs'), join(process.cwd(), 'site/src/content/docs')]
  .find((d) => existsSync(join(d, 'overview.mdx')));
if (!docsDir) throw new Error('locales.mjs: src/content/docs not found');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
export const translatedSlugs = (code) => {
  const dir = join(docsDir, code);
  const slugs = existsSync(dir) ? walk(dir).filter((f) => /\.mdx?$/.test(f)).map((f) => relative(dir, f).replace(/\.mdx?$/, '').replace(/\/index$/, '').replaceAll('\\', '/')) : [];
  return new Set(['', ...slugs]);
};
const cache = new Map();
// Every language version of an English slug: [{ locale, slug path with trailing slash }], English first.
export const versionsOf = (slug) => {
  const clean = slug.replace(/^\/|\/$/g, '');
  return ALL.filter((l) => {
    if (!l.code) return true;
    if (!cache.has(l.code)) cache.set(l.code, translatedSlugs(l.code));
    return cache.get(l.code).has(clean);
  }).map((l) => ({ locale: l, path: `/${[l.code, clean].filter(Boolean).join('/')}${clean || l.code ? '/' : ''}` }));
};
