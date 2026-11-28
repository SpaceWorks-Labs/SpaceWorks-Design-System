// Search and answer-engine metadata shared by the Starlight pages (astro.config.mjs) and the landing page.
export const siteName = 'Space Works Design System';
export const siteDescription =
  'The Space Works design system: logo, colour, type, voice, design tokens, UI specs and Space Works UX.';
export const repo = 'https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System';

// JSON-LD for the whole site: the publisher and the website, linked by @id. `home` is the absolute site root with a
// trailing slash.
export const structuredData = (home) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${home}#organization`,
        name: 'Space Works',
        url: home,
        logo: `${home}kit/icons/icon-512.png`,
        sameAs: [repo],
      },
      {
        '@type': 'WebSite',
        '@id': `${home}#website`,
        name: siteName,
        description: siteDescription,
        url: home,
        inLanguage: 'en',
        publisher: { '@id': `${home}#organization` },
      },
    ],
  });
