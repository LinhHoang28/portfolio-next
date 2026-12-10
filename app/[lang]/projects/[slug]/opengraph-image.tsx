import { ImageResponse } from 'next/og';
import { defaultLocale, hasLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pick } from '@/i18n/localized';
import { getOgFonts } from '@/lib/og-fonts';
import { getProjectBySlug, getVisibleProjects } from '@/content/projects';
import { profile } from '@/content/profile';

export const alt = 'Project Case Study';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  const visible = getVisibleProjects();
  return locales.flatMap((lang) =>
    visible.map((project) => ({ lang, slug: project.slug })),
  );
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  const lang = hasLocale(rawLang) ? rawLang : defaultLocale;
  const [dict, project, fonts] = await Promise.all([
    getDictionary(lang),
    getProjectBySlug(slug, lang),
    getOgFonts(),
  ]);

  const title = project?.title ?? pick(profile.title, lang);
  const description = project?.tagline ?? pick(profile.summary, lang);
  const tags = project?.stack.slice(0, 4) ?? [];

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
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', fontSize: '22px', fontWeight: 600, color: '#C2410C' }}>
            {`${dict.site.name} · Case Study`}
          </div>
          {project?.year && (
            <div style={{ fontSize: '22px', fontWeight: 600, color: '#5C5A55' }}>
              {String(project.year)}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '56px',
              fontWeight: 700,
              lineHeight: 1.15,
              color: '#1B1A17',
              fontFamily: 'Bricolage Grotesque',
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: '26px',
              color: '#5C5A55',
              maxWidth: '940px',
              lineHeight: 1.4,
            }}
          >
            {description}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                background: '#FFFFFF',
                border: '1px solid #E4E0D8',
                fontSize: '20px',
                fontWeight: 600,
                color: '#1B1A17',
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
