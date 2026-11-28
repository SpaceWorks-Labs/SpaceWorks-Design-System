// Public URL of a synced kit file, under the site's base path (e.g. /kit/logo/symbol.svg at the root).
export const kitUrl = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/kit/${path}`;
