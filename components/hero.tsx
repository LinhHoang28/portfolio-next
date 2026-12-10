import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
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
      className="border-b border-border pt-10 pb-14 sm:pt-14 sm:pb-18"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Physics-to-Technology Manifesto & CTAs */}
        <div className="text-left lg:col-span-5">
          <p className="font-sans text-xs font-semibold tracking-[0.06em] text-tech-accent">
            {dict.hero.eyebrow}
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:leading-[1.12]">
            {dict.hero.headlineBefore}{' '}
            <span className="text-tech-accent">
              {dict.hero.headlineAccent}
            </span>
            {dict.hero.headlineAfter}
          </h1>

          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground text-pretty sm:text-base">
            {dict.hero.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button asChild size="lg" className="cursor-pointer">
              <a href="#featured">
                {dict.hero.ctaProjects}
                <ArrowRight className="size-4 transition-transform duration-150 ease-out group-hover/button:translate-x-0.5" />
              </a>
            </Button>

            {site.features.lab && (
              <Link
                href={`/${lang}/lab` as Route}
                transitionTypes={['nav-forward']}
                className="group inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-tech-accent hover:decoration-tech-accent"
              >
                <span>{dict.hero.ctaLab}</span>
                <ArrowUpRight className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>

          <div className="mt-8 flex items-center gap-2 border-t border-border/80 pt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
            />
            <span>{dict.hero.statusLabel}</span>
          </div>
        </div>

        {/* Right Column: Bench Physics Viewport */}
        <div className="lg:col-span-7">
          <PhysicsCanvas labels={canvasLabels} />
        </div>
      </div>
    </section>
  );
}
