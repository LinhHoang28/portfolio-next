import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { getAllProjects } from '@/lib/project';
import { siteConfig } from '@/lib/site';
import { PageViewTransition } from '@/components/page-view-transition';
import { PrintResumeButton } from '@/components/print-resume-button';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Hồ sơ năng lực (CV)',
  description: `CV trực tuyến của ${siteConfig.name} — ${siteConfig.role}.`,
  alternates: {
    canonical: '/resume',
  },
};

export default async function ResumePage() {
  const projects = await getAllProjects();

  return (
    <PageViewTransition>
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 print:max-w-none print:p-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Button asChild variant="ghost" size="sm" className="-ml-2.5 cursor-pointer">
            <Link href="/about" transitionTypes={['nav-back']}>
              <ArrowLeft className="size-4" />
              Về trang Giới thiệu
            </Link>
          </Button>
          <PrintResumeButton />
        </div>

        <article className="space-y-8 rounded-2xl border bg-card p-6 text-card-foreground shadow-xs sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none">
          <header className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                {siteConfig.name}
              </h1>
              <p className="mt-1 font-mono text-sm text-muted-foreground print:text-zinc-600">
                {siteConfig.role}
              </p>
            </div>
            <div className="flex flex-col gap-1 text-xs text-muted-foreground sm:text-right print:text-zinc-700">
              <span>{siteConfig.location}</span>
              {siteConfig.links.github && (
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-4 sm:justify-end"
                >
                  github.com/{siteConfig.githubUsername}
                  <ExternalLink className="size-3 print:hidden" />
                </a>
              )}
              {siteConfig.links.email && (
                <a
                  href={`mailto:${siteConfig.links.email}`}
                  className="underline underline-offset-4"
                >
                  {siteConfig.links.email}
                </a>
              )}
            </div>
          </header>

          <section className="space-y-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground print:text-zinc-600">
              Tóm tắt
            </h2>
            <p className="text-sm leading-relaxed">
              Sinh viên Vật lý đam mê phát triển phần mềm và hệ thống kỹ thuật. Định hướng kết hợp
              nền tảng tư duy Vật lý (mô phỏng kỹ thuật, xử lý tín hiệu số, hệ thống nhúng) với công nghệ
              web hiện đại (React, Next.js App Router, TypeScript).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground print:text-zinc-600">
              Kỹ năng &amp; Công nghệ
            </h2>
            <div className="grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <h3 className="font-semibold">Web &amp; Frontend</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground print:text-zinc-700">
                  Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Hệ thống nhúng</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground print:text-zinc-700">
                  C/C++, Vi điều khiển, Giao tiếp phần cứng &amp; Thu thập dữ liệu
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Vật lý &amp; Tín hiệu</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground print:text-zinc-700">
                  Mô phỏng số, Xử lý tín hiệu số (DSP), Phân tích dữ liệu
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground print:text-zinc-600">
              Dự án tiêu biểu
            </h2>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.slug} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-sm font-semibold hover:underline print:no-underline"
                    >
                      {project.title}
                    </Link>
                    {project.year && (
                      <span className="font-mono text-xs text-muted-foreground print:text-zinc-600">
                        {project.year}
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground print:text-zinc-700">
                    {project.description}
                  </p>
                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="list-disc space-y-0.5 pl-4 text-xs text-muted-foreground print:text-zinc-700">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2 border-t pt-5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground print:text-zinc-600">
              Học vấn &amp; Kinh nghiệm
            </h2>
            <p className="text-xs italic text-muted-foreground print:not-italic print:text-zinc-700">
              (Bổ sung thông tin trường, chuyên ngành, thời gian học và các hoạt động/dự án nghiên cứu tại đây.)
            </p>
          </section>
        </article>
      </main>
    </PageViewTransition>
  );
}
