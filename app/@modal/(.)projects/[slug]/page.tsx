import { Suspense } from 'react';
import { getProjectBySlug } from '@/lib/project';
import { ProjectModal } from '@/components/project-modal';

async function ProjectModalContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return null;
  }

  return <ProjectModal project={project} />;
}

export default function InterceptedProjectModal({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <ProjectModalContent params={params} />
    </Suspense>
  );
}
