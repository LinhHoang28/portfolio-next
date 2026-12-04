import { ImageResponse } from 'next/og';
import { getProjectBySlug, projects } from '@/lib/project';
import { siteConfig } from '@/lib/site';

export const alt = 'Chi tiết dự án';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  const title = project?.title ?? siteConfig.title;
  const description = project?.description ?? siteConfig.description;
  const tags = project?.tags.slice(0, 4) ?? [];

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
            {`${siteConfig.name} · Case Study`}
          </div>
          {project?.year && (
            <div style={{ fontSize: '22px', color: '#71717a' }}>
              {project.year}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '64px', fontWeight: 700, lineHeight: 1.15 }}>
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
