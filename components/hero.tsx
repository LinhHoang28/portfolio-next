import Link from 'next/link';
import { ArrowRight, Cpu, Globe, Mail, Waves } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';

const focusAreas = [
  {
    icon: Cpu,
    title: 'Hệ thống nhúng',
    description: 'Thiết kế firmware, giao tiếp phần cứng và tối ưu tài nguyên thời gian thực.',
  },
  {
    icon: Waves,
    title: 'Mô phỏng & Tín hiệu',
    description: 'Mô hình hóa vật lý, phân tích dữ liệu và xử lý tín hiệu số.',
  },
  {
    icon: Globe,
    title: 'Web & Next.js',
    description: 'Xây dựng ứng dụng web hiệu năng cao với React, Next.js App Router và TypeScript.',
  },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b py-14 sm:py-20"
    >
      <div
        aria-hidden
        className="bg-engineering-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-xs backdrop-blur-xs">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span>{siteConfig.availability}</span>
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Xin chào, mình là {siteConfig.name}
        </h1>

        <p className="mt-2 font-mono text-xs tracking-wide text-muted-foreground sm:text-sm">
          {siteConfig.role}
        </p>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
          Mình quan tâm đến hệ thống nhúng, mô phỏng kỹ thuật, xử lý tín hiệu và
          phát triển web hiện đại với React / Next.js.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="cursor-pointer">
            <Link href="/projects" transitionTypes={['nav-forward']}>
              Xem dự án
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="cursor-pointer">
            <a href="#contact">
              <Mail className="size-4" />
              Liên hệ
            </a>
          </Button>
          <Button asChild variant="ghost" size="lg" className="cursor-pointer">
            <Link href="/about" transitionTypes={['nav-forward']}>
              Về bản thân
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {focusAreas.map((area) => {
          const Icon = area.icon;
          return (
            <div
              key={area.title}
              className="rounded-xl border bg-card/70 p-4 text-left backdrop-blur-xs transition-colors hover:border-foreground/25"
            >
              <div className="mb-2.5 inline-flex size-8 items-center justify-center rounded-lg border bg-muted/60 text-foreground">
                <Icon className="size-4" />
              </div>
              <h2 className="text-sm font-semibold">{area.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {area.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
