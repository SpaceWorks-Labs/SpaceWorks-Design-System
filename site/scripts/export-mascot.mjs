// Turns the renders of Woku (mascot/3d/render.py) into the published files in mascot/:
//
//   woku, icon, views/, poses/, expressions/   a PNG and a WebP each
//   loops/<name>.webp and .gif                 the animations, timed by mascot/3d/pace.json
//   poses/<name>-512.webp            the 512 px still of each pose
//   walk/woku-walk-<left|right>.webp           eight 256x176 frames side by side (the sprite sheet apps use)
//   walk/woku-walk-<left|right>-animated.*     the same walk as one animated picture
//   dark/...                                   every file again with the Warm Cream sticker border, for dark surfaces
//
// The border is 4 px per 256 px of picture, drawn around the art; the art itself is untouched.
// Run from site/ after rendering: node scripts/export-mascot.mjs [only=<text in the path>]
import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const mascot = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'mascot');
const renders = process.env.WOKU_RENDERS || join(tmpdir(), 'woku-renders');
const pace = JSON.parse(readFileSync(join(mascot, '3d', 'pace.json'), 'utf8'));
const tokens = JSON.parse(readFileSync(join(mascot, '..', 'tokens', 'tokens.json'), 'utf8'));
const CREAM = [1, 3, 5].map((i) => parseInt(tokens.brand['warm-cream'].slice(i, i + 2), 16));
const only = process.argv.find((a) => a.startsWith('only='))?.slice(5) ?? '';
if (!existsSync(renders)) throw new Error(`No renders in ${renders}. Run mascot/3d/render.py first.`);

/** Puts a cream die-cut border around the picture. */
async function sticker(png) {
  const { data, info: { width: w, height: h } } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const r = Math.max(2, Math.round(w / 64)), edge = new Uint8Array(w * h), disc = [];
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) {
    const cover = Math.min(1, Math.max(0, r + 0.5 - Math.hypot(x, y)));
    if (cover) disc.push([x, y, cover]);
  }
  const alpha = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : data[(y * w + x) * 4 + 3]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const a = alpha(x, y);
    if (a < 128) continue;
    edge[y * w + x] = 255;
    if (alpha(x - 1, y) > 127 && alpha(x + 1, y) > 127 && alpha(x, y - 1) > 127 && alpha(x, y + 1) > 127) continue;
    for (const [dx, dy, c] of disc) {
      const X = x + dx, Y = y + dy;
      if (X >= 0 && Y >= 0 && X < w && Y < h) edge[Y * w + X] = Math.max(edge[Y * w + X], Math.round(c * 255));
    }
  }
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const a = data[i * 4 + 3] / 255, b = edge[i] / 255, t = a + b * (1 - a);
    for (let c = 0; c < 3; c++) out[i * 4 + c] = t ? Math.round((data[i * 4 + c] * a + CREAM[c] * b * (1 - a)) / t) : 0;
    out[i * 4 + 3] = Math.round(t * 255);
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}
/** GIF transparency is on or off, so the alpha is cut at half. */
async function hard(png, width) {
  const { data, info } = await sharp(png).resize({ width }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let p = 3; p < data.length; p += 4) data[p] = data[p] >= 128 ? 255 : 0;
  return sharp(data, { raw: info }).png().toBuffer();
}
const save = (path, buffer) => {
  mkdirSync(dirname(join(mascot, path)), { recursive: true });
  writeFileSync(join(mascot, path), buffer);
  console.log(`export-mascot: ${path} ${Math.round(buffer.length / 1024)} KB`);
};
const frames = (dir) => readdirSync(join(renders, dir)).filter((f) => f.endsWith('.png')).sort().map((f) => readFileSync(join(renders, dir, f)));
const names = (dir) => !existsSync(join(renders, dir)) ? [] : readdirSync(join(renders, dir)).filter((f) => f.endsWith('.png')).map((f) => `${dir}/${f.slice(0, -4)}`);
const wanted = (path) => path.includes(only);
const WEBP = { quality: 88, alphaQuality: 95, effort: 6 };

async function animated(path, pngs, [ms, hold], width, gifWidth) {
  const delay = pngs.map((_, i) => (i ? ms : hold));
  const small = await Promise.all(pngs.map((p) => sharp(p).resize({ width }).png().toBuffer()));
  save(`${path}.webp`, await sharp(small, { join: { animated: true } }).webp({ ...WEBP, quality: 84, loop: 0, delay }).toBuffer());
  const flat = await Promise.all(pngs.map((p) => hard(p, gifWidth)));
  save(`${path}.gif`, await sharp(flat, { join: { animated: true } }).gif({ loop: 0, delay, effort: 10, dither: 0.6 }).toBuffer());
}

for (const dark of [false, true]) {
  const to = dark ? 'dark/' : '', art = (png) => (dark ? sticker(png) : png);
  for (const name of ['woku', 'icon', ...names('views'), ...names('poses'), ...names('expressions')].filter(wanted)) {
    const png = await art(readFileSync(join(renders, `${name}.png`)));
    save(`${to}${name}.png`, await sharp(png).png({ compressionLevel: 9, effort: 10 }).toBuffer());
    save(`${to}${name}.webp`, await sharp(png).resize({ width: 1024, withoutEnlargement: true }).webp(WEBP).toBuffer());
    // the 512 px pose still that product UI and the site use
    if (name.startsWith('poses/')) save(`${to}${name}-512.webp`, await sharp(png).resize({ width: 512 }).webp({ quality: 78, effort: 5 }).toBuffer());
  }
  for (const name of (existsSync(join(renders, 'loops')) ? readdirSync(join(renders, 'loops')) : []).filter((n) => !n.startsWith('.') && wanted(`loops/${n}`)))
    await animated(`${to}loops/${name}`, await Promise.all(frames(`loops/${name}`).map(art)), pace[name], 512, 256);
  for (const side of ['right', 'left'].filter((s) => wanted(`walk/woku-walk-${s}`))) {
    // the sticker is drawn at the size it is seen, so its width matches the other files
    const steps = await Promise.all(frames(`walk-${side}`).map(art));
    const cells = await Promise.all(steps.map((p) => sharp(p).resize(256, 176).png().toBuffer()));
    const sheet = sharp({ create: { width: 2048, height: 176, channels: 4, background: '#0000' } }).composite(cells.map((input, i) => ({ input, left: i * 256, top: 0 })));
    save(`${to}walk/woku-walk-${side}.webp`, await sheet.webp({ ...WEBP, quality: 92 }).toBuffer());
    await animated(`${to}walk/woku-walk-${side}-animated`, steps, pace.walk, 768, 384);
  }
}
