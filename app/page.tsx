import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Hero } from '@/components/hero';
import { GitHubRepos, GitHubReposSkeleton } from '@/components/github-repos';
import { ContactForm } from '@/components/contact-form';
import { Button } from '@/components/ui/button';
import { PageViewTransition } from '@/components/page-view-transition';
import { siteConfig, siteUrl } from '@/lib/site';

export default function HomePage() {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: siteUrl,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin].filter(Boolean),
  };

  return (
    <PageViewTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <Hero />

        <section id="github" className="py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Open Source
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">
                Hoạt động trên GitHub
              </h2>
            </div>
            {siteConfig.links.github && (
              <Button asChild variant="outline" size="sm" className="w-fit cursor-pointer">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Xem trang GitHub
                  <ArrowRight className="size-3.5" />
                </a>
              </Button>
            )}
          </div>

          <Suspense fallback={<GitHubReposSkeleton />}>
            <GitHubRepos username={siteConfig.githubUsername} />
          </Suspense>
        </section>

        <section id="contact" className="border-t py-14 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Kết nối
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            Liên hệ với mình
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Bạn có ý tưởng dự án hoặc muốn trao đổi về kỹ thuật? Hãy để lại thông tin bên dưới hoặc xem qua{' '}
            <Link
              href="/projects"
              transitionTypes={['nav-forward']}
              className="font-medium text-foreground underline underline-offset-4"
            >
              các dự án của mình
            </Link>
            .
          </p>
          <ContactForm />
        </section>
      </main>
    </PageViewTransition>
  );
}
