import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { site } from '@/content/site';
import {
  PhysicsCanvas,
  type PhysicsCanvasLabels,
} from '@/components/physics-canvas';
import { Button } from '@/components/ui/button';

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const canvasLabels: PhysicsCanvasLabels = {
    canvasAria: dict.hero.canvasAria,
    interactHint: dict.hero.interactHint,
    appliedTechLabel: dict.hero.appliedTechLabel,
    modes: {
      waves: {
        label: dict.hero.modeWavesLabel,
        equation: dict.hero.modeWavesEq,
        tech: dict.hero.modeWavesTech,
      },
      dynamics: {
        label: dict.hero.modeDynamicsLabel,
        equation: dict.hero.modeDynamicsEq,
        tech: dict.hero.modeDynamicsTech,
      },
      quantum: {
        label: dict.hero.modeQuantumLabel,
        equation: dict.hero.modeQuantumEq,
        tech: dict.hero.modeQuantumTech,
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative overflow-x-clip border-b pt-8 pb-12 sm:pt-12 sm:pb-16"
    >
      <div
        aria-hidden
        className="bg-engineering-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.045),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.075),transparent_68%)]"
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Column: Engineering Physics Manifesto & CTAs */}
        <div className="text-left lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1 font-mono text-xs font-medium text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur-xs">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>{dict.hero.eyebrow}</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.14]">
            {dict.hero.headlineBefore}{' '}
            <span className="text-blue-600 dark:text-blue-400">
              {dict.hero.headlineAccent}
            </span>
            {dict.hero.headlineAfter}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
            {dict.hero.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="cursor-pointer">
              <a href="#featured">
                {dict.hero.ctaProjects}
                <ArrowRight className="size-4 transition-transform duration-150 ease-out group-hover/button:translate-x-0.5" />
              </a>
            </Button>

            {site.features.lab && (
              <Button asChild variant="outline" size="lg" className="cursor-pointer">
                <Link
                  href={`/${lang}/lab` as Route}
                  transitionTypes={['nav-forward']}
                >
                  {dict.hero.ctaLab}
                  <ArrowRight className="size-4 transition-transform duration-150 ease-out group-hover/button:translate-x-0.5" />
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Right Column: Interactive Physics-to-Technology Canvas */}
        <div className="lg:col-span-7">
          <PhysicsCanvas labels={canvasLabels} />
        </div>
      </div>
    </section>
  );
}
