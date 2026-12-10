import type { MetadataRoute } from 'next';
import { defaultLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pick } from '@/i18n/localized';
import { SITE_URL } from '@/lib/site-config';
import { profile } from '@/content/profile';

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const dict = await getDictionary(defaultLocale);

  return {
    id: `${SITE_URL}/${defaultLocale}`,
    name: `${dict.site.name} — ${pick(profile.title, defaultLocale)}`,
    short_name: dict.site.name,
    description: pick(profile.summary, defaultLocale),
    start_url: `/${defaultLocale}`,
    display: 'standalone',
    background_color: '#F7F5F0',
    theme_color: '#14130F',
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
