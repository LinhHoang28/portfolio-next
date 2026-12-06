import { ImageResponse } from 'next/og';
import { defaultLocale, hasLocale, locales } from '@/i18n/config';
import { pick } from '@/i18n/localized';
import { profile } from '@/content/profile';

export const alt = profile.displayName;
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
          background: 'linear-gradient(135deg, #09090b 0%, #18181b 100%)',
          color: '#fafafa',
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
              border: '1px solid #3f3f46',
              background: '#27272a',
              fontSize: '22px',
              fontWeight: 700,
            }}
          >
            {profile.brandMark}
          </div>
          <div style={{ fontSize: '24px', color: '#a1a1aa' }}>
            {pick(profile.headline, lang)}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '68px', fontWeight: 700, lineHeight: 1.1 }}>
            {profile.displayName}
          </div>
          <div
            style={{
              fontSize: '30px',
              color: '#d4d4d8',
              maxWidth: '900px',
              lineHeight: 1.35,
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
            borderTop: '1px solid #27272a',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#a1a1aa',
          }}
        >
          <div>Next.js 16 · React 19 · Embedded &amp; Signal Processing</div>
          <div style={{ color: '#34d399' }}>{pick(profile.location, lang)}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
