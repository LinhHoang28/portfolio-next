import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Cpu, Globe, Waves } from 'lucide-react';
import portraitImg from '@/public/me.png';
import { siteConfig } from '@/lib/site';
import { Button } from '@/components/ui/button';
import { PageViewTransition } from '@/components/page-view-transition';
import { SignalSandbox } from '@/components/signal-sandbox';

export const metadata: Metadata = {
  title: 'Giới thiệu',
  description: `Tìm hiểu thêm về ${siteConfig.name} — định hướng Vật lý, hệ thống nhúng, xử lý tín hiệu và phát triển web với Next.js.`,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: `Giới thiệu | ${siteConfig.name}`,
    description: `Tìm hiểu thêm về ${siteConfig.name} — định hướng Vật lý, hệ thống nhúng, xử lý tín hiệu và phát triển web với Next.js.`,
    url: '/about',
  },
};

const skillGroups = [
  {
    icon: Globe,
    category: 'Web & Full-stack',
    items: ['Next.js (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS'],
  },
  {
    icon: Cpu,
    category: 'Hệ thống nhúng',
    items: ['C / C++', 'Vi điều khiển & RTOS', 'Giao thức phần cứng'],
  },
  {
    icon: Waves,
    category: 'Vật lý & Tín hiệu',
    items: ['Mô phỏng kỹ thuật', 'Xử lý tín hiệu số (DSP)', 'Phân tích dữ liệu'],
  },
];

export default function AboutPage() {
  return (
    <PageViewTransition>
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-start gap-10 md:grid-cols-[200px_1fr]">
          <div className="mx-auto md:mx-0">
            <div className="relative size-44 overflow-hidden rounded-2xl border bg-muted shadow-sm sm:size-48">
              <Image
                src={portraitImg}
                alt={`Ảnh chân dung của ${siteConfig.name}`}
                fill
                priority
                placeholder="blur"
                sizes="(max-width: 768px) 176px, 192px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-center font-mono text-xs text-muted-foreground md:text-left">
              {siteConfig.location}
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                About
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                Giới thiệu
              </h1>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {siteConfig.role}
              </p>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Mình là sinh viên Vật lý yêu thích phát triển web. Mình đặc biệt hứng thú
                với điểm giao thoa giữa thế giới vật lý (hệ thống nhúng, đo đạc, xử lý tín hiệu,
                mô phỏng) và phần mềm web hiện đại bằng React / Next.js.
              </p>
              <p className="text-sm italic">
                (Phần tiểu sử chi tiết, quá trình học tập và kinh nghiệm thực tế sẽ được cập nhật thêm.)
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild className="cursor-pointer">
                <Link href="/projects" transitionTypes={['nav-forward']}>
                  Khám phá dự án
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="cursor-pointer">
                <Link href="/#contact">Liên hệ với mình</Link>
              </Button>
            </div>
          </div>
        </div>

        <section className="mt-14 border-t pt-10">
          <h2 className="text-xl font-semibold tracking-tight">
            Lĩnh vực &amp; Công nghệ quan tâm
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.category}
                  className="rounded-xl border bg-card p-5 text-card-foreground"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="inline-flex size-8 items-center justify-center rounded-lg border bg-muted/60">
                      <Icon className="size-4" />
                    </div>
                    <h3 className="text-sm font-semibold">{group.category}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-14 border-t pt-10">
          <SignalSandbox />
        </section>
      </main>
    </PageViewTransition>
  );
}
