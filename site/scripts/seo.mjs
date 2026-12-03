// Search and answer-engine metadata shared by the Starlight pages (astro.config.mjs) and the landing page.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ALL, productSite } from './locales.mjs';

export const siteName = 'Space Works Design System';
export const siteDescription =
  'The open-source Space Works design system: design tokens, components, brand, motion and UX rules for makerspace, hackerspace and fab lab software.';
export const repo = 'https://github.com/SpaceWorks-Labs/SpaceWorks-Design-System';
const org = 'https://github.com/SpaceWorks-Labs';
const license = 'https://www.gnu.org/licenses/agpl-3.0.html';
// The same entities, by the same @id, as the Space Works website (SpaceWorks-Labs-Website/sitegen/schema.py), so search
// and answer engines see one organisation, one founder and one TinkerSpace across both domains.
export const ids = {
  organization: `${productSite}#organization`,
  founder: `${productSite}#founder`,
  tinkerspace: `${productSite}#tinkerspace-kochi`,
  tinkerhub: `${productSite}#tinkerhub`,
  // The website defines the software once, on its platform page.
  product: `${productSite}platform/#software`,
};
export const creator = {
  name: 'Shaan Shoukath',
  url: 'https://shaans.works/',
  sameAs: [
    'https://shaans.works/',
    'https://github.com/Shaan-Shoukath',
    'https://www.linkedin.com/in/shaan-shoukath-04a9b12b2/',
    'https://medium.com/@shaanshoukath',
  ],
};
// Search terms the site answers for, head term first. Product terms point readers on to spaceworkslabs.tech.
export const keywords = [
  'design system', 'open-source design system', 'design tokens', 'makerspace software design system',
  'makerspace management software', 'hackerspace software', 'hackerspace management', 'fab lab software',
  'tool library software', 'makerspace inventory management', 'makerspace machine management', 'equipment lending',
  '3D printing queue', 'TinkerSpace', 'TinkerHub', 'Kerala hackerspace', 'Kochi makerspace', 'Space Works', 'SpaceWorks',
];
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
        '@id': ids.organization,
        name: 'Space Works',
        alternateName: ['SpaceWorks', 'SpaceWorks Labs', 'Space Works Labs'],
        url: productSite,
        areaServed: 'Worldwide',
        description:
          'Free, open-source, self-hosted software for makerspaces, fab labs, hackerspaces, tool libraries, school labs, hardware startups and personal workshops.',
        logo: { '@type': 'ImageObject', url: `${productSite}brand/icon-512.png`, width: 512, height: 512 },
        sameAs: [org, home],
        knowsAbout: ['makerspace management', 'hackerspace software', 'fab lab software', 'tool library software',
          'makerspace inventory management', 'machine management', 'design systems', 'design tokens', 'self-hosted software'],
        founder: { '@id': ids.founder },
        foundingLocation: { '@id': ids.tinkerspace },
      },
      {
        '@type': 'Person',
        '@id': ids.founder,
        name: creator.name,
        url: creator.url,
        sameAs: creator.sameAs,
        jobTitle: 'Maker',
        description: 'Maker of Space Works, backend engineer and solution architect in Kochi, and a core organiser of Maker Faire Kochi.',
        knowsAbout: ['makerspace operations', 'hardware inventory management', 'self-hosted software', 'design systems'],
        homeLocation: { '@type': 'Place', name: 'Kochi, Kerala, India' },
        worksFor: { '@id': ids.organization },
      },
      {
        '@type': 'NGO',
        '@id': ids.tinkerhub,
        name: 'TinkerHub',
        alternateName: 'TinkerHub Foundation',
        url: 'https://tinkerhub.org/',
        sameAs: ['https://github.com/tinkerhub'],
      },
      {
        '@type': 'Place',
        '@id': ids.tinkerspace,
        name: 'TinkerSpace Kochi',
        alternateName: ['TinkerSpace', 'TinkerSpace Kalamassery'],
        description:
          "TinkerHub's free, 24/7 open tech lab and hackerspace in Kalamassery, Kochi. It runs its inventory, tool lending and machine management on Space Works.",
        url: 'https://tinkerhub.org/tinkerspace',
        address: { '@type': 'PostalAddress', streetAddress: 'Seaport-Airport Road, Thrikkakara', addressLocality: 'Kalamassery, Kochi', addressRegion: 'Kerala', postalCode: '682022', addressCountry: 'IN' },
        containedInPlace: { '@type': 'AdministrativeArea', name: 'Kerala, India' },
      },
      {
        '@type': 'WebSite',
        '@id': `${home}#website`,
        name: siteName,
        alternateName: ['SpaceWorks Design System', 'Space Works design kit'],
        description: siteDescription,
        url: home,
        inLanguage: ALL.map((l) => l.hreflang),
        publisher: { '@id': ids.organization },
        about: { '@id': `${home}#design-system` },
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${home}#design-system`,
        name: siteName,
        description:
          'Design tokens, components, brand, motion and UX rules shared by every Space Works product, for web, Android and iOS.',
        url: home,
        codeRepository: repo,
        license,
        version,
        programmingLanguage: ['CSS', 'JSON', 'TypeScript', 'Kotlin', 'Swift'],
        isAccessibleForFree: true,
        keywords: keywords.join(', '),
        author: { '@id': ids.organization },
        creator: { '@id': ids.founder },
        targetProduct: { '@id': ids.product },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': ids.product,
        name: 'Space Works',
        alternateName: 'SpaceWorks',
        description:
          'Free, open-source, self-hosted management software for makerspaces, fab labs, hackerspaces and tool libraries: inventory and QR tool lending, machines and 3D printing, events, bookings, memberships and a shop in one install.',
        url: productSite,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Makerspace management software',
        operatingSystem: 'Linux (Docker Compose)',
        audience: ['Makerspaces', 'Hackerspaces', 'Fab labs', 'Tool libraries', 'School and university labs', 'Hardware startups', 'Personal workshops']
          .map((audienceType) => ({ '@type': 'Audience', audienceType })),
        license,
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': ids.organization },
        creator: { '@id': ids.founder },
        sameAs: ['https://github.com/SpaceWorks-Labs/SpaceWorks'],
        keywords:
          'makerspace management software, hackerspace software, fab lab management software, tool library software, makerspace inventory, machine management, equipment lending, 3D printing queue, open source, self-hosted',
      },
    ],
  });

// Questions and answers from a page's Markdown: the section under the H2 that follows a `<!-- faq -->` marker, one
// `### question` per answer, until the next H2. Links are reduced to their text. Used for FAQPage JSON-LD, so the
// structured data is always the visible text (check-seo.mjs verifies it).
export const faqFromMarkdown = (body = '') => {
  const at = body.indexOf('<!-- faq -->');
  if (at < 0) return [];
  const section = body.slice(at).split(/\n## /)[1]?.split('\n').slice(1).join('\n') || '';
  const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
  return section.split(/\n### /).slice(1).map((block) => {
    const [q, ...rest] = block.split('\n');
    return { q: plain(q), a: plain(rest.join(' ')) };
  }).filter((i) => i.q && i.a);
};
export const faqLd = (url, items, lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  inLanguage: lang,
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
