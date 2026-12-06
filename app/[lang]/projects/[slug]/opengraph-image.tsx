import { ImageResponse } from 'next/og';
import { defaultLocale, hasLocale, locales } from '@/i18n/config';
import { pick } from '@/i18n/localized';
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
  const project = await getProjectBySlug(slug, lang);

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
          background: 'linear-gradient(135deg, #09090b 0%, #18181b 100%)',
          color: '#fafafa',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', fontSize: '22px', color: '#a1a1aa' }}>
            {`${profile.displayName} · Case Study`}
          </div>
          {project?.year && (
            <div style={{ fontSize: '22px', color: '#71717a' }}>
              {String(project.year)}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '60px', fontWeight: 700, lineHeight: 1.15 }}>
            {title}
          </div>
          <div
            style={{
              fontSize: '28px',
              color: '#d4d4d8',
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
                background: '#27272a',
                border: '1px solid #3f3f46',
                fontSize: '20px',
                color: '#e4e4e7',
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
