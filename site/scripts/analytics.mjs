// Cloudflare Web Analytics for this site (product rules §8, cookieless provider; decision DS-12). The site token is a
// public identifier that appears in every page, so it lives here; with an empty token no script is added.
export const cloudflareWebAnalyticsToken = '8b53fded764948f4b16fa8ffe491b796';
export const beaconHead = cloudflareWebAnalyticsToken
  ? [{ tag: 'script', attrs: { defer: true, src: 'https://static.cloudflareinsights.com/beacon.min.js',
      'data-cf-beacon': JSON.stringify({ token: cloudflareWebAnalyticsToken }) } }]
  : [];
