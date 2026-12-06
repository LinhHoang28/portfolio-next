import type { MetadataRoute } from 'next';
import { defaultLocale } from '@/i18n/config';
import { pick } from '@/i18n/localized';
import { SITE_URL } from '@/lib/site-config';
import { profile } from '@/content/profile';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: `${SITE_URL}/${defaultLocale}`,
    name: `${profile.displayName} — ${pick(profile.title, defaultLocale)}`,
    short_name: profile.displayName,
    description: pick(profile.summary, defaultLocale),
    start_url: `/${defaultLocale}`,
    display: 'standalone',
    background_color: '#09090b',
    theme_color: '#09090b',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '16x16 32x32 48x48',
        type: 'image/x-icon',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
