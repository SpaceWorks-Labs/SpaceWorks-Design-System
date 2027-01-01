// Writes a Markdown copy of every indexable page at <page>/index.md (decision DS-14), the same as the Space Works
// website, for AI answer engines and agents that read Markdown. Each page links to its copy with
// <link rel="alternate" type="text/markdown"> (src/routeData.ts, src/components/Landing.astro). Noindex pages
// (raw demos and the English fallbacks under other languages) get no copy. Run after `astro build`.
import { fileURLToPath } from 'node:url';
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { unified } from 'unified';
import rehypeParse from 'rehype-parse';
import rehypeRemark from 'rehype-remark';
import remarkGfm from 'remark-gfm';
import remarkStringify from 'remark-stringify';
import { select, selectAll } from 'hast-util-select';
import { remove } from 'unist-util-remove';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(dist).filter((f) => basename(f) === 'index.html' && !/^(kit|examples|pagefind|_astro)\//.test(relative(dist, f).replaceAll('\\', '/')));
const toMarkdown = unified().use(rehypeRemark).use(remarkGfm).use(remarkStringify, { bullet: '-', fences: true, rule: '-' });
const parse = unified().use(rehypeParse);
const attr = (html, re) => html.match(re)?.[1]?.replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&') || '';
const yaml = (s) => JSON.stringify(s);
let written = 0;

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  if (/<meta name="robots" content="noindex/.test(html)) continue;
  const tree = parse.parse(html);
  const main = select('.sl-markdown-content', tree) || select('main', tree);
  if (!main) continue;
  // Interface chrome and decoration carry no content.
  const chrome = (n) => {
    if (n.type !== 'element') return false;
    const p = n.properties || {};
    if (p.ariaHidden === 'true' || p.ariaHidden === true || (p.hidden !== undefined && p.hidden !== false)) return true;
    if (['script', 'style', 'svg', 'button', 'template', 'nav'].includes(n.tagName)) return true;
    // Heading anchor links: their only text is the screen-reader label "Section titled …" (heading.anchorLabel).
    if (n.tagName === 'a' && [].concat(p.className || []).includes('sl-anchor-link')) return true;
    return n.tagName === 'figure' && !selectAll('pre, img', n).length;
  };
  remove(main, chrome);
  const title = attr(html, /<title>([^<]*)<\/title>/);
  const h1 = select('h1', tree);
  const heading = h1 ? toMarkdown.stringify(toMarkdown.runSync({ type: 'root', children: [h1] })).trim() : `# ${title}`;
  const body = toMarkdown.stringify(await toMarkdown.run({ type: 'root', children: main.children })).trim();
  const front = [
    '---',
    `title: ${yaml(title)}`,
    `description: ${yaml(attr(html, /<meta name="description" content="([^"]*)"/))}`,
    `url: ${attr(html, /<link rel="canonical" href="([^"]*)"/)}`,
    `lang: ${attr(html, /<html[^>]* lang="([^"]*)"/)}`,
    ...(html.match(/"dateModified":"([^"]+)"/) ? [`updated: ${html.match(/"dateModified":"([^"]+)"/)[1].slice(0, 10)}`] : []),
    '---',
  ].join('\n');
  const out = join(dirname(file), 'index.md');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `${front}\n\n${main.tagName === 'main' ? '' : `${heading}\n\n`}${body}\n`);
  written++;
}
console.log(`write-markdown: ${written} Markdown copies`);

// Each copy names its HTML page as canonical in an HTTP header, so search engines fold the copy into the page instead
// of crawling it as a duplicate ("Crawled - currently not indexed").
const { origin: siteOrigin, base: siteBase } = await import('./site-base.mjs');
const headers = join(dist, '_headers');
writeFileSync(headers, `${readFileSync(headers, 'utf8').trimEnd()}\n\n# Markdown copies point search engines at their HTML page (scripts/write-markdown.mjs).\n${siteBase}/index.md\n  Link: <${siteOrigin}${siteBase}/>; rel="canonical"\n\n${siteBase}/*/index.md\n  Link: <${siteOrigin}${siteBase}/:splat/>; rel="canonical"\n`);

// llms.txt names the other languages; starlight-llms-txt lists only the English docs.
const llms = join(dist, 'llms.txt');
const { LOCALES } = await import('./locales.mjs');
const { origin, base } = await import('./site-base.mjs');
const langs = LOCALES.map((l) => `- [${l.label}](${origin}${base}/${l.code}/) (${l.hreflang}): ${JSON.parse(readFileSync(new URL(`../src/i18n/landing/${l.code}.json`, import.meta.url), 'utf8')).meta.description}`);
writeFileSync(llms, `${readFileSync(llms, 'utf8').trimEnd()}\n\n## Other languages\n\n${langs.join('\n')}\n\n## The Space Works software\n\n- [Space Works](https://spaceworkslabs.tech/): features, installation, documentation and comparisons of the makerspace software.\n- [Space Works for AI tools](https://spaceworkslabs.tech/llms.txt): the website's own llms.txt.\n`);
