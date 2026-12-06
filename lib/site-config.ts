export const PRODUCTION_SITE_URL = 'https://linhhoang28.vercel.app';

function resolveSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, '');
  }

  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/\/+$/, '')}`;
  }

  return PRODUCTION_SITE_URL;
}

/** Canonical site URL used across metadata, sitemaps, robots, and manifest. */
export const SITE_URL = resolveSiteUrl();

/** Public URL guaranteed never to expose localhost/loopback on printed/shared CVs. */
export const PUBLIC_SITE_URL = /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(
  SITE_URL,
)
  ? PRODUCTION_SITE_URL
  : SITE_URL;
