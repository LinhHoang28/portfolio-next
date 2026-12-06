import type { Metadata } from 'next';
import { locales, localeMeta, type Locale } from '@/i18n/config';

export function pageMetadata(
  lang: Locale,
  path: string,
  title: string,
  description: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  const normalizedPath = path === '/' ? '' : path;
  const languages = Object.fromEntries(
    locales.map((l) => [localeMeta[l].hreflang, `/${l}${normalizedPath}`]),
  );

  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${normalizedPath}`,
      languages: {
        ...languages,
        'x-default': `/vi${normalizedPath}`,
      },
    },
    openGraph: {
      title,
      description,
      type,
      locale: localeMeta[lang].ogLocale,
      url: `/${lang}${normalizedPath}`,
    },
  };
}
