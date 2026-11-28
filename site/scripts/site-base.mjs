// The one place the site's address is decided. It is served by Cloudflare Workers at the root of
// https://system.spaceworkslabs.tech (decision DS-11). DESIGN_SITE_URL (the origin, for the sitemap and canonical
// links) and DESIGN_SITE_BASE (a path prefix, "/" for the root) override it, for example to preview under another host.
// `base` has no trailing slash, and is '' at the root, so `${base}/kit/...` is always a valid path.
export const origin = (process.env.DESIGN_SITE_URL || 'https://system.spaceworkslabs.tech').replace(/\/+$/, '');
const raw = (process.env.DESIGN_SITE_BASE ?? '/').trim();
export const base = ('/' + raw.replace(/^\/+|\/+$/g, '')).replace(/^\/$/, '');
// What Astro's `base` option takes.
export const astroBase = base || '/';
