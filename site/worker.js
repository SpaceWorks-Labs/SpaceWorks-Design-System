// Runs only when no built file matches the address. Pages that are not translated into a language are not published
// under /<code>/ (scripts/drop-fallbacks.mjs, decision DS-15), so an old or guessed /<code>/<page>/ address redirects
// permanently to the English page when it exists; anything else gets the site's 404 page. The codes are those of
// scripts/locales.mjs (scripts/drop-fallbacks.mjs fails the build when they differ). The site is served at the root
// (DS-11); a preview under DESIGN_SITE_BASE keeps its pages but not these redirects.
const LANGUAGES = /^\/(es|pt|fr|de|it|ja|zh|hi|id|ml)(\/(?!(?:es|pt|fr|de|it|ja|zh|hi|id|ml)\/).+)$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = url.pathname.match(LANGUAGES);
    if (match) {
      const english = new URL(`${url.origin}${match[2].replace(/^\/+/, '/')}${url.search}`);
      const found = await env.ASSETS.fetch(new Request(english, { method: 'HEAD' }));
      // Only documentation pages: a file such as /es/robots.txt, or the 404 page, stays a 404.
      const page = found.status >= 300 || (found.headers.get('Content-Type') || '').startsWith('text/html');
      if (found.status < 400 && page && !/^\/404(\.html|\/)?$/.test(match[2])) {
        const target = new URL(found.headers.get('Location') || english.href, english);
        if (target.origin === url.origin) return Response.redirect(target.href, 301);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
