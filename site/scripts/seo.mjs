// Search and answer-engine metadata shared by the Starlight pages (astro.config.mjs) and the landing page.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const siteName = 'Space Works Design System';
export const siteDescription =
  'The Space Works design system: logo, colour, type, voice, design tokens, UI specs and Space Works UX.';
export const repo = 'https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System';
const org = 'https://github.com/SpaceWorks-Labs';
const productSite = 'https://spaceworkslabs.tech/';
const license = 'https://www.gnu.org/licenses/agpl-3.0.html';
export const creator = {
  name: 'Shaan Shoukath',
  url: 'https://www.shaans.works',
  sameAs: [
    'https://github.com/Shaan-Shoukath',
    'https://www.linkedin.com/in/shaan-shoukath-04a9b12b2/',
    'https://medium.com/@shaanshoukath',
  ],
};
// The build runs from site/, the same way the landing page reads VERSION.
const version = readFileSync(join(process.cwd(), '..', 'VERSION'), 'utf8').trim();

// JSON-LD for the whole site, linked by @id: the publisher, the website, the design system it documents, and the
// SpaceWorks product it is the design system of. `home` is the absolute site root with a trailing slash.
export const structuredData = (home) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${home}#organization`,
        name: 'Space Works',
        alternateName: ['SpaceWorks', 'SpaceWorks Labs', 'Space Works Labs'],
        areaServed: 'Worldwide',
        description:
          'Space Works builds free, open-source, self-hosted software for makerspaces, fab labs, hardware startups, communities and makers.',
        url: productSite,
        logo: `${home}kit/icons/icon-512.png`,
        sameAs: [org, productSite],
        founder: { '@id': `${home}#creator` },
      },
      {
        '@type': 'Person',
        '@id': `${home}#creator`,
        name: creator.name,
        url: creator.url,
        sameAs: creator.sameAs,
        jobTitle: 'Backend engineer',
        homeLocation: { '@type': 'Place', name: 'Kochi, Kerala, India' },
        worksFor: { '@id': `${home}#organization` },
      },
      {
        '@type': 'WebSite',
        '@id': `${home}#website`,
        name: siteName,
        description: siteDescription,
        url: home,
        inLanguage: 'en',
        publisher: { '@id': `${home}#organization` },
        about: { '@id': `${home}#design-system` },
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${home}#design-system`,
        name: siteName,
        description:
          'Design tokens, components, brand, motion and UX rules shared by every SpaceWorks product, for web, Android and iOS.',
        url: home,
        codeRepository: repo,
        license,
        version,
        programmingLanguage: ['CSS', 'JSON', 'TypeScript', 'Kotlin', 'Swift'],
        isAccessibleForFree: true,
        author: { '@id': `${home}#organization` },
        creator: { '@id': `${home}#creator` },
        isPartOf: { '@id': `${home}#spaceworks` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${home}#spaceworks`,
        name: 'SpaceWorks',
        description:
          'Open-source, self-hosted makerspace management software: inventory, tool and equipment lending with QR check-out, 3D printing, members and an audit trail.',
        url: productSite,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Makerspace management software',
        operatingSystem: 'Web',
        audience: {
          '@type': 'Audience',
          audienceType: 'Makerspaces, fab labs, hackerspaces, hardware startups, tool libraries and individual makers',
        },
        license,
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': `${home}#organization` },
        creator: { '@id': `${home}#creator` },
        sameAs: ['https://github.com/SpaceWorks-Labs/SpaceWorks'],
        keywords:
          'makerspace management software, fab lab management software, hackerspace software, tool library software, equipment lending, inventory management, 3D printing queue, open source, self-hosted',
      },
    ],
  });
