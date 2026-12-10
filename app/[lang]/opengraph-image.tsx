import { ImageResponse } from 'next/og';
import { defaultLocale, hasLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pick } from '@/i18n/localized';
import { getOgFonts } from '@/lib/og-fonts';
import { profile } from '@/content/profile';

export const alt = 'Personal Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = hasLocale(rawLang) ? rawLang : defaultLocale;
  const [dict, fonts] = await Promise.all([getDictionary(lang), getOgFonts()]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#F7F5F0',
          color: '#1B1A17',
          fontFamily: 'Be Vietnam Pro',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              border: '1px solid #E4E0D8',
              background: '#FFFFFF',
              color: '#C2410C',
              fontSize: '22px',
              fontWeight: 700,
              fontFamily: 'Bricolage Grotesque',
            }}
          >
            {profile.brandMark}
          </div>
          <div style={{ fontSize: '22px', fontWeight: 600, color: '#5C5A55' }}>
            {pick(profile.headline, lang)}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '72px',
              fontWeight: 700,
              lineHeight: 1.08,
              color: '#1B1A17',
              fontFamily: 'Bricolage Grotesque',
            }}
          >
            {dict.site.name}
          </div>
          <div
            style={{
              fontSize: '28px',
              color: '#5C5A55',
              maxWidth: '920px',
              lineHeight: 1.4,
            }}
          >
            {pick(profile.summary, lang)}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #E4E0D8',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#5C5A55',
          }}
        >
          <div style={{ color: '#C2410C', fontWeight: 600 }}>
            {pick(profile.title, lang)}
          </div>
          <div style={{ color: '#047857', fontWeight: 600 }}>
            {pick(profile.location, lang)}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
