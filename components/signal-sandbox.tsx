'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Activity, RotateCcw } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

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
  const { resolvedTheme } = useTheme();
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const [freq, setFreq] = useState(2.5);
  const [noise, setNoise] = useState(0.22);
  const [sampleRate, setSampleRate] = useState(14);
  const [enableFilter, setEnableFilter] = useState(true);
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);

  const animateWave = userPlaying ?? !prefersReducedMotion;
  const nyquistRate = freq * 2;
  const hasAliasingRisk = sampleRate < nyquistRate;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const renderFrame = () => {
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
      const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
      const rawColor = isDark ? 'rgba(148,163,184,0.55)' : 'rgba(71,85,105,0.5)';
      const filteredColor = isDark ? '#38bdf8' : '#2563eb';
      const sampleColor = hasAliasingRisk ? '#ef4444' : '#10b981';

      const midY = height / 2;
      const amp = height * 0.3;

      // Grid lines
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

      // Continuous noisy signal
      const steps = Math.max(160, Math.floor(width / 2));
      const rawValues: number[] = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const base = Math.sin(2 * Math.PI * freq * t + phase);
        const harmonic =
          noise * Math.sin(2 * Math.PI * (freq * 4.7) * t + phase * 1.9);
        rawValues.push(base + harmonic);
      }

      ctx.strokeStyle = rawColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      rawValues.forEach((val, idx) => {
        const x = (idx / steps) * width;
        const y = midY - val * amp;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Low-pass EMA filtered signal
      if (enableFilter) {
        const alpha = 0.14;
        let ema = rawValues[0] ?? 0;
        ctx.strokeStyle = filteredColor;
        ctx.lineWidth = 2.25;
        ctx.beginPath();
        rawValues.forEach((val, idx) => {
          ema = alpha * val + (1 - alpha) * ema;
          const x = (idx / steps) * width;
          const y = midY - ema * amp;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }

      // Discrete ADC sampling markers (Nyquist demo)
      ctx.fillStyle = sampleColor;
      for (let n = 0; n <= sampleRate; n++) {
        const t = n / sampleRate;
        const x = t * width;
        const val =
          Math.sin(2 * Math.PI * freq * t + phase) +
          noise * Math.sin(2 * Math.PI * (freq * 4.7) * t + phase * 1.9);
        const y = midY - val * amp;
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (animateWave) {
        phase += 0.03;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => cancelAnimationFrame(rafId);
  }, [freq, noise, sampleRate, enableFilter, animateWave, resolvedTheme, hasAliasingRisk]);

  return (
    <div className="rounded-2xl border bg-card p-5 text-card-foreground sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <Activity className="size-3.5" />
            <span>Interactive Lab · Signal Sampling &amp; Filtering</span>
          </div>
          <h3 className="mt-1 text-base font-semibold">
            Mô phỏng lấy mẫu Nyquist &amp; Lọc thông thấp (EMA)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={
              hasAliasingRisk
                ? 'rounded-full border border-destructive/40 bg-destructive/10 px-2.5 py-0.5 font-mono text-[11px] text-destructive'
                : 'rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-400'
            }
          >
            {hasAliasingRisk
              ? `Nguy cơ Aliasing (fs < ${nyquistRate.toFixed(1)} Hz)`
              : `Đạt chuẩn Nyquist (fs ≥ ${nyquistRate.toFixed(1)} Hz)`}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="cursor-pointer font-mono text-xs"
            onClick={() => {
              setFreq(2.5);
              setNoise(0.22);
              setSampleRate(14);
              setEnableFilter(true);
            }}
          >
            <RotateCcw className="size-3.5" />
            Đặt lại
          </Button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border bg-background/60 p-2">
        <canvas
          ref={canvasRef}
          aria-label="Biểu đồ mô phỏng sóng tín hiệu, nhiễu, lọc thông thấp và các điểm lấy mẫu ADC"
          className="h-48 w-full sm:h-56"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 bg-slate-500" /> Tín hiệu gốc + nhiễu
        </span>
        {enableFilter && (
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-3 bg-blue-600 dark:bg-sky-400" /> Sau lọc EMA
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`inline-block size-2 rounded-full ${
              hasAliasingRisk ? 'bg-red-500' : 'bg-emerald-500'
            }`}
          />
          Điểm lấy mẫu ADC ({sampleRate} Hz)
        </span>
      </div>

      <div className="mt-5 grid gap-4 border-t pt-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between font-mono">
            <span>Tần số f₁</span>
            <span>{freq.toFixed(1)} Hz</span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            step={0.5}
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="w-full cursor-pointer accent-foreground"
          />
        </label>

        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between font-mono">
            <span>Nhiễu cao tần</span>
            <span>{Math.round(noise * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={0.6}
            step={0.02}
            value={noise}
            onChange={(e) => setNoise(Number(e.target.value))}
            className="w-full cursor-pointer accent-foreground"
          />
        </label>

        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between font-mono">
            <span>Lấy mẫu fₛ</span>
            <span>{sampleRate} Hz</span>
          </div>
          <input
            type="range"
            min={4}
            max={36}
            step={1}
            value={sampleRate}
            onChange={(e) => setSampleRate(Number(e.target.value))}
            className="w-full cursor-pointer accent-foreground"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <Button
            type="button"
            size="sm"
            variant={enableFilter ? 'default' : 'outline'}
            className="cursor-pointer text-xs"
            onClick={() => setEnableFilter((v) => !v)}
          >
            {enableFilter ? 'Lọc EMA: Bật' : 'Lọc EMA: Tắt'}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="cursor-pointer text-xs"
            onClick={() => setUserPlaying(!animateWave)}
          >
            {animateWave ? 'Tạm dừng' : 'Chạy tiếp'}
          </Button>
        </div>
      </div>
    </div>
  );
}
