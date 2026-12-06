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
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/dictionary-provider';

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

      const isDark = resolvedTheme === 'dark';
      const gridColor = isDark
        ? 'rgba(255,255,255,0.08)'
        : 'rgba(15,23,42,0.08)';
      const rawColor = isDark
        ? 'rgba(148,163,184,0.55)'
        : 'rgba(71,85,105,0.5)';
      const filteredColor = isDark ? '#3b82f6' : '#2563eb';
      const sampleColor = hasAliasingRisk ? '#ef4444' : '#10b981';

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

    const onVisibilityChange = () => {
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
      }
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [freq, noise, sampleRate, alpha, enableFilter, animateWave, resolvedTheme, hasAliasingRisk]);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)] sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
            <Activity className="size-3.5" />
            <span>{t('lab', 'eyebrow')}</span>
          </div>
          <h2 className="mt-1 text-base font-semibold tracking-tight">{t('lab', 'title')}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={
              hasAliasingRisk
                ? 'inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-amber-700 dark:text-amber-400'
                : 'inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-emerald-700 dark:text-emerald-400'
            }
          >
            {hasAliasingRisk ? (
              <AlertTriangle className="size-3 shrink-0" />
            ) : (
              <CheckCircle2 className="size-3 shrink-0" />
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
            className="cursor-pointer font-mono text-xs"
            onClick={() => dispatch({ type: 'reset' })}
          >
            <RotateCcw className="size-3.5" />
            {t('lab', 'reset')}
          </Button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-border bg-background p-2 dark:bg-background/70">
        <canvas
          ref={canvasRef}
          aria-label={t('lab', 'canvasAria')}
          className="h-52 w-full sm:h-64"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[11px] tabular-nums text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 bg-slate-500" />{' '}
          {t('lab', 'legendRaw')}
        </span>
        {enableFilter && (
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-3 bg-blue-600 dark:bg-blue-500" />{' '}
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
          <div className="flex justify-between font-mono tabular-nums">
            <span>{t('lab', 'freqLabel')}</span>
            <span>{numFmt.format(freq)} Hz</span>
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
            className="min-h-6 w-full cursor-pointer rounded-sm accent-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:accent-blue-500"
          />
        </label>

        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between font-mono tabular-nums">
            <span>{t('lab', 'noiseLabel')}</span>
            <span>{intFmt.format(Math.round(noise * 100))}%</span>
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
            className="min-h-6 w-full cursor-pointer rounded-sm accent-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:accent-blue-500"
          />
        </label>

        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between font-mono tabular-nums">
            <span>{t('lab', 'sampleRateLabel')}</span>
            <span>{intFmt.format(sampleRate)} Hz</span>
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
            className="min-h-6 w-full cursor-pointer rounded-sm accent-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:accent-blue-500"
          />
        </label>

        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between font-mono tabular-nums">
            <span>{t('lab', 'alphaLabel')}</span>
            <span>{alphaFmt.format(alpha)}</span>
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
            className="min-h-6 w-full cursor-pointer rounded-sm accent-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-50 dark:accent-blue-500"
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
