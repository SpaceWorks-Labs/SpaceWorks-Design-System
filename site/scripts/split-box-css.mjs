// Splits the kit's box-open.css for the site, rule by rule; no rule or keyframe is changed. Every page needs the
// core (theme colours, the `hov` logo hover, forced grounds, forced colours, reduced motion), but only a few render a
// `loop`, `once` or `mono` mark: those rules, and the keyframes only they use, go to a second file that those pages
// import. Every top-level block goes to exactly one half, unchanged; an unbalanced source throws.
const VARIANT = /\.sw-box\.(loop|once|mono)(?![\w-])/;

function blocks(css) {
  const out = [];
  let depth = 0, start = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) { out.push(css.slice(start, i + 1).trim()); start = i + 1; }
  }
  if (depth !== 0 || css.slice(start).trim()) throw new Error('split-box-css: unbalanced box-open.css');
  return out;
}

export function splitBoxCss(css) {
  const all = blocks(css);
  const head = (b) => b.replace(/^(\/\*[\s\S]*?\*\/\s*)+/, '');
  const isVariant = (b) => !head(b).startsWith('@') && head(b).slice(0, head(b).indexOf('{')).split(',').every((s) => VARIANT.test(s));
  const rules = all.filter((b) => !head(b).startsWith('@keyframes'));
  const core = [], variants = [];
  for (const b of all) {
    const name = head(b).match(/^@keyframes\s+([\w-]+)/)?.[1];
    if (!name) { (isVariant(b) ? variants : core).push(b); continue; }
    const used = new RegExp(`(?<![\\w-])${name}(?![\\w-])`);
    const users = rules.filter((r) => used.test(r));
    (users.length && users.every(isVariant) ? variants : core).push(b);
  }
  return { core: core.join('\n') + '\n', variants: variants.join('\n') + '\n' };
}
