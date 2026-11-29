import { defineCollection } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Starlight UI strings for languages it does not ship (Malayalam), in src/content/i18n/<lang>.json (decision DS-14).
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
