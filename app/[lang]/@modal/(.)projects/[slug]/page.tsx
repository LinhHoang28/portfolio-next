import { Suspense } from 'react';
import { hasLocale } from '@/i18n/config';
import { getProjectBySlug } from '@/content/projects';
import { ProjectModal } from '@/components/projects/project-modal';

async function ProjectModalContent({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return null;

  const project = await getProjectBySlug(slug, lang);
  if (!project) return null;

  return <ProjectModal project={project} />;
}

export default function InterceptedProjectModal({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <ProjectModalContent params={params} />
    </Suspense>
  );
}
