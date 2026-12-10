'use client';

import {
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useSyncExternalStore,
} from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/dictionary-provider';
import { readCanvasPalette } from '@/lib/css-tokens';

type SandboxState = {
  freq: number;
  noise: number;
  sampleRate: number;
  alpha: number;
  enableFilter: boolean;
  userPlaying: boolean | null;
};

type SandboxAction =
  | { type: 'set_freq'; value: number }
  | { type: 'set_noise'; value: number }
  | { type: 'set_sample_rate'; value: number }
  | { type: 'set_alpha'; value: number }
  | { type: 'toggle_filter' }
  | { type: 'set_playing'; value: boolean }
  | { type: 'reset' };

const INITIAL_STATE: SandboxState = {
  freq: 2.5,
  noise: 0.22,
  sampleRate: 14,
  alpha: 0.14,
  enableFilter: true,
  userPlaying: null,
};

function sandboxReducer(
  state: SandboxState,
  action: SandboxAction,
): SandboxState {
  switch (action.type) {
    case 'set_freq':
      return { ...state, freq: action.value };
    case 'set_noise':
      return { ...state, noise: action.value };
    case 'set_sample_rate':
      return { ...state, sampleRate: action.value };
    case 'set_alpha':
      return { ...state, alpha: action.value };
    case 'toggle_filter':
      return { ...state, enableFilter: !state.enableFilter };
    case 'set_playing':
      return { ...state, userPlaying: action.value };
    case 'reset':
      return { ...INITIAL_STATE, userPlaying: state.userPlaying };
  }
}

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function SignalSandbox() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bufferRef = useRef<Float32Array>(new Float32Array(1024));
  const phaseRef = useRef(0);

  const { resolvedTheme } = useTheme();
  const { lang, t } = useI18n();
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const [state, dispatch] = useReducer(sandboxReducer, INITIAL_STATE);
  const { freq, noise, sampleRate, alpha, enableFilter, userPlaying } = state;

  const animateWave = userPlaying ?? !prefersReducedMotion;
  const nyquistRate = freq * 2;
  const hasAliasingRisk = sampleRate < nyquistRate;

  const numFmt = useMemo(
    () =>
      new Intl.NumberFormat(lang, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
    [lang],
  );
  const alphaFmt = useMemo(
    () =>
      new Intl.NumberFormat(lang, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [lang],
  );
  const intFmt = useMemo(() => new Intl.NumberFormat(lang), [lang]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let inViewport = true;

    let palette = readCanvasPalette();

    const drawCurrentFrame = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const gridColor = `rgba(${palette.foregroundRgb}, 0.08)`;
      const rawColor = `rgba(${palette.mutedRgb}, 0.55)`;
      const filteredColor = palette.accent;
      const sampleColor = hasAliasingRisk ? palette.destructive : palette.success;

      const midY = height / 2;
      const amp = height * 0.3;

      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      for (let gx = 0; gx <= width; gx += width / 8) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      ctx.stroke();

      const steps = Math.max(160, Math.floor(width / 2));
      if (bufferRef.current.length < steps + 1) {
        bufferRef.current = new Float32Array(steps + 1);
      }
      const rawValues = bufferRef.current;
      const phase = phaseRef.current;

      for (let i = 0; i <= steps; i++) {
        const time = i / steps;
        const base = Math.sin(2 * Math.PI * freq * time + phase);
        const harmonic =
          noise * Math.sin(2 * Math.PI * (freq * 4.7) * time + phase * 1.9);
        rawValues[i] = base + harmonic;
      }

      ctx.strokeStyle = rawColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let idx = 0; idx <= steps; idx++) {
        const x = (idx / steps) * width;
        const y = midY - rawValues[idx] * amp;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (enableFilter) {
        let ema = rawValues[0] ?? 0;
        ctx.strokeStyle = filteredColor;
        ctx.lineWidth = 2.25;
        ctx.beginPath();
        for (let idx = 0; idx <= steps; idx++) {
          ema = alpha * rawValues[idx] + (1 - alpha) * ema;
          const x = (idx / steps) * width;
          const y = midY - ema * amp;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      ctx.fillStyle = sampleColor;
      for (let n = 0; n <= sampleRate; n++) {
        const time = n / sampleRate;
        const x = time * width;
        const val =
          Math.sin(2 * Math.PI * freq * time + phase) +
          noise * Math.sin(2 * Math.PI * (freq * 4.7) * time + phase * 1.9);
        const y = midY - val * amp;
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const tick = () => {
      rafId = 0;
      if (!animateWave || !inViewport || document.visibilityState !== 'visible') {
        return;
      }
      phaseRef.current += 0.03;
      drawCurrentFrame();
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (animateWave && inViewport && document.visibilityState === 'visible') {
        if (rafId === 0) {
          rafId = requestAnimationFrame(tick);
        }
      } else if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    drawCurrentFrame();
    syncLoop();

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inViewport = entries.some((entry) => entry.isIntersecting);
              syncLoop();
            },
            { threshold: 0.05 },
          )
        : null;

    observer?.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      palette = readCanvasPalette();
      drawCurrentFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const onVisibilityChange = () => {
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
      }
      observer?.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [freq, noise, sampleRate, alpha, enableFilter, animateWave, resolvedTheme, hasAliasingRisk]);

  return (
    <div className="rounded-lg border border-border bg-card p-5 text-card-foreground sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.06em] uppercase text-tech-accent">
            <Activity className="size-3.5" />
            <span>{t('lab', 'eyebrow')}</span>
          </div>
          <h2 className="mt-1 text-base font-semibold tracking-tight">{t('lab', 'title')}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={
              hasAliasingRisk
                ? 'inline-flex items-center gap-1.5 font-sans text-xs font-medium tabular-nums text-amber-700 dark:text-amber-400'
                : 'inline-flex items-center gap-1.5 font-sans text-xs font-medium tabular-nums text-emerald-700 dark:text-emerald-400'
            }
          >
            {hasAliasingRisk ? (
              <AlertTriangle className="size-3.5 shrink-0" />
            ) : (
              <CheckCircle2 className="size-3.5 shrink-0" />
            )}
            <span>
              {hasAliasingRisk
                ? `${t('lab', 'aliasingPrefix')} ${numFmt.format(nyquistRate)} Hz)`
                : `${t('lab', 'nyquistPrefix')} ${numFmt.format(nyquistRate)} Hz)`}
            </span>
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="cursor-pointer font-sans text-xs"
            onClick={() => dispatch({ type: 'reset' })}
          >
            <RotateCcw className="size-3.5" />
            {t('lab', 'reset')}
          </Button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-md border border-border bg-background p-2 dark:bg-background/70">
        <canvas
          ref={canvasRef}
          aria-label={t('lab', 'canvasAria')}
          className="h-52 w-full sm:h-64"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4 font-sans text-xs tabular-nums text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 bg-slate-500" />{' '}
          {t('lab', 'legendRaw')}
        </span>
        {enableFilter && (
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-3 bg-tech-accent" />{' '}
            {t('lab', 'legendFiltered')}
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`inline-block size-2 rounded-full ${
              hasAliasingRisk ? 'bg-amber-500' : 'bg-emerald-500'
            }`}
          />
          {t('lab', 'legendSamples')} ({intFmt.format(sampleRate)} Hz)
        </span>
      </div>

      <div className="mt-5 grid gap-4 border-t pt-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="font-sans">{t('lab', 'freqLabel')}</span>
            <span className="font-sans font-medium tabular-nums">{numFmt.format(freq)} Hz</span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            step={0.5}
            value={freq}
            aria-valuetext={`${numFmt.format(freq)} Hz`}
            onChange={(e) =>
              dispatch({ type: 'set_freq', value: Number(e.target.value) })
            }
            className="min-h-10 w-full cursor-pointer rounded-sm accent-tech-accent focus-visible:ring-2 focus-visible:ring-ring sm:min-h-6"
          />
        </label>

        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="font-sans">{t('lab', 'noiseLabel')}</span>
            <span className="font-sans font-medium tabular-nums">{intFmt.format(Math.round(noise * 100))}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={0.6}
            step={0.02}
            value={noise}
            aria-valuetext={`${intFmt.format(Math.round(noise * 100))}%`}
            onChange={(e) =>
              dispatch({ type: 'set_noise', value: Number(e.target.value) })
            }
            className="min-h-10 w-full cursor-pointer rounded-sm accent-tech-accent focus-visible:ring-2 focus-visible:ring-ring sm:min-h-6"
          />
        </label>

        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="font-sans">{t('lab', 'sampleRateLabel')}</span>
            <span className="font-sans font-medium tabular-nums">{intFmt.format(sampleRate)} Hz</span>
          </div>
          <input
            type="range"
            min={4}
            max={36}
            step={1}
            value={sampleRate}
            aria-valuetext={`${intFmt.format(sampleRate)} Hz`}
            onChange={(e) =>
              dispatch({
                type: 'set_sample_rate',
                value: Number(e.target.value),
              })
            }
            className="min-h-10 w-full cursor-pointer rounded-sm accent-tech-accent focus-visible:ring-2 focus-visible:ring-ring sm:min-h-6"
          />
        </label>

        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="font-sans">{t('lab', 'alphaLabel')}</span>
            <span className="font-sans font-medium tabular-nums">{alphaFmt.format(alpha)}</span>
          </div>
          <input
            type="range"
            min={0.04}
            max={0.5}
            step={0.02}
            value={alpha}
            disabled={!enableFilter}
            aria-valuetext={alphaFmt.format(alpha)}
            onChange={(e) =>
              dispatch({ type: 'set_alpha', value: Number(e.target.value) })
            }
            className="min-h-10 w-full cursor-pointer rounded-sm accent-tech-accent focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-6"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-1 lg:justify-end">
          <Button
            type="button"
            size="sm"
            variant={enableFilter ? 'default' : 'outline'}
            className="cursor-pointer text-xs"
            onClick={() => dispatch({ type: 'toggle_filter' })}
          >
            {enableFilter ? t('lab', 'filterOn') : t('lab', 'filterOff')}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="cursor-pointer text-xs"
            onClick={() =>
              dispatch({ type: 'set_playing', value: !animateWave })
            }
          >
            {animateWave ? t('lab', 'pause') : t('lab', 'resume')}
          </Button>
        </div>
      </div>
    </div>
  );
}
