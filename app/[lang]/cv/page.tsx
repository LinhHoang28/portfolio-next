import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { Route } from 'next';
import { notFound } from 'next/navigation';
import { Download, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pick } from '@/i18n/localized';
import { formatPeriod } from '@/lib/date';
import { pageMetadata } from '@/lib/seo';
import { buildCv } from '@/content/cv';
import { has } from '@/content/types';
import { GitHubIcon, LinkedInIcon } from '@/components/brand-icons';
import { PageViewTransition } from '@/components/page-view-transition';
import { PrintResumeButton } from '@/components/print-resume-button';
import { getProjectStatusLabel } from '@/components/projects/project-status-badge';
import { Button } from '@/components/ui/button';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);
  const cv = buildCv(lang);

  return pageMetadata(
    lang,
    '/cv',
    dict.resume.metaTitle,
    `${dict.resume.metaDescPrefix} ${dict.site.name} — ${cv.header.headline}.`,
  );
}

export default async function CvPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const cv = buildCv(lang);
  const pdfFileName =
    lang === 'en' ? 'LinhHoang_CV_EN.pdf' : 'LinhHoang_CV_VI.pdf';
  // TODO(Linh): đặt file PDF LinhHoang_CV_VI.pdf và LinhHoang_CV_EN.pdf vào public/cv/ để bật nút Tải PDF
  const hasStaticPdf = existsSync(
    join(process.cwd(), 'public', 'cv', pdfFileName),
  );

  const contactItems: { text: string; href?: string; icon: ReactNode }[] = [
    {
      text: cv.header.location,
      icon: <MapPin aria-hidden="true" className="size-3.5 shrink-0" />,
    },
    ...(has(cv.header.email)
      ? [
          {
            text: cv.header.email,
            href: `mailto:${cv.header.email}`,
            icon: <Mail aria-hidden="true" className="size-3.5 shrink-0" />,
          },
        ]
      : []),
    ...(has(cv.header.phone)
      ? [
          {
            text: cv.header.phone,
            icon: <Phone aria-hidden="true" className="size-3.5 shrink-0" />,
          },
        ]
      : []),
    ...(has(cv.header.github)
      ? [
          {
            text: cv.header.githubHandle,
            href: cv.header.github,
            icon: <GitHubIcon className="size-3.5 shrink-0" />,
          },
        ]
      : []),
    ...(has(cv.header.linkedin)
      ? [
          {
            text: cv.header.linkedinHandle,
            href: cv.header.linkedin,
            icon: <LinkedInIcon className="size-3.5 shrink-0" />,
          },
        ]
      : []),
    {
      text: cv.header.website,
      href: cv.header.websiteHref,
      icon: <Globe aria-hidden="true" className="size-3.5 shrink-0" />,
    },
  ];

  const experienceSection = cv.experience && (
    <section className="space-y-3">
      <h2 className="border-b pb-1 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground print:border-zinc-300 print:text-black">
        {dict.resume.experienceHeading}
      </h2>
      <div className="space-y-3">
        {cv.experience.map((exp) => (
          <div
            key={`${exp.organization.en}-${exp.start}`}
            className="space-y-1 break-inside-avoid"
          >
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-sm font-semibold">
                {pick(exp.role, lang)} — {pick(exp.organization, lang)}
              </p>
              <span className="shrink-0 font-sans text-xs tabular-nums text-muted-foreground print:text-zinc-700">
                {formatPeriod(exp.start, exp.end, lang, dict.about.present)}
              </span>
            </div>
            <ul className="list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-muted-foreground print:text-black">
              {pick(exp.bullets, lang).map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );

  const projectsSection = cv.projects.length > 0 && (
    <section className="space-y-3">
      <h2 className="border-b pb-1 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground print:border-zinc-300 print:text-black">
        {dict.resume.projectsHeading}
      </h2>
      <div className="space-y-3.5">
        {cv.projects.map((project) => {
          const statusLabel = getProjectStatusLabel(project.status, dict.projects);

          return (
            <div key={project.slug} className="space-y-1 break-inside-avoid">
              <div className="flex items-baseline justify-between gap-4">
                <Link
                  href={`/${lang}/projects/${project.slug}` as Route}
                  className="text-sm font-semibold decoration-border underline-offset-4 transition-colors hover:text-tech-accent hover:underline hover:decoration-tech-accent print:no-underline"
                >
                  {project.title}
                </Link>
                <span className="shrink-0 font-sans text-xs tabular-nums text-muted-foreground print:text-zinc-700">
                  {project.year} · {statusLabel}
                </span>
              </div>
              {has(project.role) && (
                <p className="font-sans text-xs font-medium text-muted-foreground print:text-zinc-700">
                  {project.role}
                </p>
              )}
              <p className="text-xs leading-relaxed text-muted-foreground print:text-black">
                {project.tagline}
              </p>
              {has(project.bullets) && (
                <ul className="list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-muted-foreground print:text-black">
                  {project.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );

  return (
    <PageViewTransition>
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 print:max-w-none print:p-0">
        <div
          data-no-print
          className="mb-6 flex flex-wrap items-center justify-end gap-2 print:hidden"
        >
          {hasStaticPdf && (
            <Button asChild variant="outline" size="sm" className="cursor-pointer">
              <a href={`/cv/${pdfFileName}`} download={pdfFileName}>
                <Download className="size-4" />
                {dict.ui.downloadPdf}
              </a>
            </Button>
          )}
          <PrintResumeButton />
        </div>

        {/* CV 1 cột chuẩn ATS */}
        <article className="cv space-y-5 rounded-lg border border-border bg-card p-6 text-card-foreground sm:p-10 print:max-w-none print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none">
          <div className="space-y-2 border-b pb-4 print:border-zinc-300">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {dict.site.name}
            </h1>
            <p className="text-sm text-muted-foreground print:text-black">
              {cv.header.headline}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-sans text-sm tabular-nums text-muted-foreground print:text-xs print:text-black">
              {contactItems.map((item) => (
                <span
                  key={item.text}
                  className="inline-flex items-center gap-1.5"
                >
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={
                        item.href.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className="underline underline-offset-4 decoration-border transition-colors hover:text-tech-accent hover:decoration-tech-accent print:no-underline"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <section className="space-y-1.5">
            <h2 className="border-b pb-1 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground print:border-zinc-300 print:text-black">
              {dict.resume.summaryHeading}
            </h2>
            <p className="text-sm leading-relaxed">{cv.summary}</p>
          </section>

          {cv.education.length > 0 && (
            <section className="space-y-2">
              <h2 className="border-b pb-1 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground print:border-zinc-300 print:text-black">
                {dict.resume.educationHeading}
              </h2>
              {cv.education.map((edu) => (
                <div
                  key={edu.school.en}
                  className="space-y-1 text-sm break-inside-avoid"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-semibold">{pick(edu.school, lang)}</p>
                    {has(edu.start) && (
                      <span className="shrink-0 font-sans text-xs tabular-nums text-muted-foreground print:text-zinc-700">
                        {formatPeriod(
                          edu.start,
                          edu.end,
                          lang,
                          dict.about.present,
                          edu.expected ? dict.about.expected : undefined,
                        )}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground print:text-black">
                    {pick(edu.degree, lang)} · {pick(edu.field, lang)} ·{' '}
                    {pick(edu.location, lang)}
                  </p>
                  {has(edu.gpa) && (
                    <p className="text-xs tabular-nums text-muted-foreground print:text-black">
                      {dict.about.gpaLabel} {edu.gpa.value}/{edu.gpa.scale}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Khi có kinh nghiệm thực tế, đưa Experience lên trên Projects */}
          {cv.experience ? (
            <>
              {experienceSection}
              {projectsSection}
            </>
          ) : (
            projectsSection
          )}

          <section className="space-y-2">
            <h2 className="border-b pb-1 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground print:border-zinc-300 print:text-black">
              {dict.resume.skillsHeading}
            </h2>
            <div className="space-y-1.5 text-xs">
              {cv.skills.map((group) => (
                <p key={group.id} className="leading-relaxed">
                  <span className="font-semibold text-foreground print:text-black">
                    {pick(group.category, lang)}:{' '}
                  </span>
                  <span className="text-muted-foreground print:text-black">
                    {group.items.join(', ')}
                  </span>
                </p>
              ))}
            </div>
          </section>

          {cv.awards && (
            <section className="space-y-2">
              <h2 className="border-b pb-1 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground print:border-zinc-300 print:text-black">
                {dict.resume.awardsHeading}
              </h2>
              <ul className="space-y-1 text-xs tabular-nums text-muted-foreground print:text-black">
                {cv.awards.map((a) => (
                  <li key={a.title.en}>
                    <span className="font-medium text-foreground print:text-black">
                      {pick(a.title, lang)}
                    </span>{' '}
                    · {pick(a.issuer, lang)} ({a.year})
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>
    </PageViewTransition>
  );
}
