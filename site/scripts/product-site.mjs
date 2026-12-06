// The product website, where everything about the software lives. Kept apart from locales.mjs, which reads the docs
// folder with node:fs, so worker.js can import it too (its retired-page redirects, decision DS-16).
export const productSite = 'https://spaceworkslabs.tech/';
export const productUrl = (path = '', code = '') => `${productSite}${code ? `${code}/` : ''}${path}`;
