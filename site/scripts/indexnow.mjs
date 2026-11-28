// Tells IndexNow (Bing, which feeds ChatGPT Search and Copilot, plus Yandex, Naver and Seznam) about every URL in the
// built sitemap. Run after a deploy with DESIGN_SITE_URL set to the live origin.
import { readFileSync } from 'node:fs';

const key = '818bcfb9b1bc4aa414bddd6018ba25dc'; // public by design: served at /<key>.txt (site/public)
const origin = process.env.DESIGN_SITE_URL;
if (!origin) throw new Error('Set DESIGN_SITE_URL to the live origin');
const host = new URL(origin).host;
const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const file of ['llms.txt', 'llms-full.txt', 'llms-small.txt']) urlList.push(`${origin}/${file}`);
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URLs, HTTP ${response.status}`);
if (!response.ok) process.exitCode = 1;
