'use client';

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from 'react';
import { useTheme } from '@/components/theme-provider';
import { readCanvasPalette, type CanvasPalette } from '@/lib/css-tokens';
import { cn } from '@/lib/utils';

export type PhysicsMode = 'waves' | 'dynamics' | 'quantum';

export type PhysicsCanvasLabels = {
  canvasAria: string;
  interactHint: string;
  appliedTechLabel: string;
  modes: Record<
    PhysicsMode,
    {
      label: string;
      equation: string;
      tech: string;
    }
  >;
};

type Ripple = {
  x: number;
  y: number;
  bornAt: number;
};

const MODE_ORDER: PhysicsMode[] = ['waves', 'dynamics', 'quantum'];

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

export function PhysicsCanvas({ labels }: { labels: PhysicsCanvasLabels }) {
  const [mode, setMode] = useState<PhysicsMode>('waves');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const elapsedRef = useRef(0);
  const pointerRef = useRef<{
    x: number;
    y: number;
    active: boolean;
    down: boolean;
  }>({
    x: 0.5,
    y: 0.45,
    active: false,
    down: false,
  });
  const ripplesRef = useRef<Ripple[]>([]);
  const dynRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    trail: { x: number; y: number }[];
    lastAutoImpulse: number;
  }>({
    x: 92,
    y: -48,
    vx: 28,
    vy: 64,
    trail: [],
    lastAutoImpulse: 0,
  });
  const quantumRef = useRef<{
    center: number;
    k: number;
    energyLevel: number;
  }>({
    center: 0.25,
    k: 3.4,
    energyLevel: 1,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let rafId = 0;
    let inViewport = true;
    const startTime = performance.now();
    let prevTime = startTime;

    elapsedRef.current = 0;
    ripplesRef.current = [];
    dynRef.current.lastAutoImpulse = 0;
    dynRef.current.trail = [];

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      if (width === 0 || height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let palette: CanvasPalette = readCanvasPalette();

    const drawGrid = () => {
      const gridStroke = `rgba(${palette.foregroundRgb}, 0.055)`;
      const step = 28;
      ctx.strokeStyle = gridStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = step; x < width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = step; y < height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    };

    const drawWaves = (t: number) => {
      const accentRgb = palette.accentRgb;
      const secondaryStroke = `rgba(${palette.mutedRgb}, 0.22)`;

      const cols = Math.max(18, Math.floor(width / 22));
      const rows = Math.max(10, Math.floor(height / 22));
      const padX = 18;
      const padY = 18;
      const spanX = Math.max(1, width - padX * 2);
      const spanY = Math.max(1, height - padY * 2);

      const ptr = pointerRef.current;
      const px = ptr.x * width;
      const py = ptr.y * height;

      ripplesRef.current = ripplesRef.current.filter(
        (r) => t - r.bornAt >= 0 && t - r.bornAt < 4.2,
      );

      const computePsi = (gx: number, gy: number): number => {
        let psi = 0.45 * Math.sin(0.036 * gx - 2.3 * t + 0.012 * gy);

        const ax = width * 0.25;
        const ay = height * 0.5;
        const da = Math.hypot(gx - ax, gy - ay);
        psi += (0.55 * Math.sin(0.062 * da - 3.1 * t)) / (1 + da * 0.0055);

        if (ptr.active) {
          const dp = Math.hypot(gx - px, gy - py);
          psi += (0.95 * Math.sin(0.085 * dp - 4.4 * t)) / (1 + dp * 0.006);
        }

        for (const r of ripplesRef.current) {
          const age = t - r.bornAt;
          const dr = Math.hypot(gx - r.x * width, gy - r.y * height);
          const front = age * 155;
          const envelope =
            Math.exp(-Math.pow((dr - front) / 56, 2)) *
            Math.exp(-age * 0.65);
          psi += 1.25 * envelope * Math.sin(0.095 * (dr - front));
        }

        return psi;
      };

      for (let r = 0; r < rows; r += 2) {
        const baseY = padY + (r / (rows - 1)) * spanY;
        ctx.strokeStyle = secondaryStroke;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const baseX = padX + (c / (cols - 1)) * spanX;
          const psi = computePsi(baseX, baseY);
          const y = baseY - psi * 7.5;
          if (c === 0) ctx.moveTo(baseX, y);
          else ctx.lineTo(baseX, y);
        }
        ctx.stroke();
      }

      for (let r = 0; r < rows; r++) {
        const baseY = padY + (r / (rows - 1)) * spanY;
        for (let c = 0; c < cols; c++) {
          const baseX = padX + (c / (cols - 1)) * spanX;
          const psi = computePsi(baseX, baseY);
          const norm = Math.max(0, Math.min(1, (psi + 1.2) / 2.4));
          const radius = 1.15 + norm * 2.1;
          const alpha = 0.16 + norm * 0.72;
          ctx.fillStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(baseX, baseY - psi * 7.5, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (ptr.active) {
        ctx.strokeStyle = `rgba(${accentRgb}, 0.55)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.moveTo(px - 14, py);
        ctx.lineTo(px + 14, py);
        ctx.moveTo(px, py - 14);
        ctx.lineTo(px, py + 14);
        ctx.stroke();
      }
    };

    const drawDynamics = (t: number, dt: number) => {
      const accent = palette.accent;
      const accentRgb = palette.accentRgb;
      const mutedStroke = `rgba(${palette.mutedRgb}, 0.24)`;

      const cx = width / 2;
      const cy = height / 2;
      const dyn = dynRef.current;
      const ptr = pointerRef.current;

      if (!prefersReducedMotion) {
        if (ptr.down) {
          const tx = ptr.x * width - cx;
          const ty = ptr.y * height - cy;
          dyn.vx = (tx - dyn.x) * 8;
          dyn.vy = (ty - dyn.y) * 8;
          dyn.x = tx;
          dyn.y = ty;
        } else {
          const k = 14.5;
          const c = 0.85;
          const ax = -k * dyn.x - c * dyn.vx;
          const ay = -k * dyn.y - c * dyn.vy;
          dyn.vx += ax * dt;
          dyn.vy += ay * dt;
          dyn.x += dyn.vx * dt;
          dyn.y += dyn.vy * dt;

          const energy =
            dyn.x * dyn.x + dyn.y * dyn.y + dyn.vx * dyn.vx + dyn.vy * dyn.vy;
          if (energy < 140 && t - dyn.lastAutoImpulse > 2.2) {
            dyn.lastAutoImpulse = t;
            const angle = t * 1.3;
            dyn.vx += Math.cos(angle) * 190;
            dyn.vy += Math.sin(angle) * 145;
          }
        }

        dyn.trail.push({ x: cx + dyn.x, y: cy + dyn.y });
        if (dyn.trail.length > 70) dyn.trail.shift();
      } else if (dyn.trail.length === 0) {
        for (let i = 0; i < 65; i++) {
          const a = i * 0.22;
          const r = 108 * Math.exp(-i * 0.032);
          dyn.trail.push({
            x: cx + Math.cos(a) * r,
            y: cy + Math.sin(a) * r * 0.72,
          });
        }
        dyn.x = 24;
        dyn.y = -12;
      }

      const cols = 11;
      const rows = 7;
      ctx.strokeStyle = mutedStroke;
      ctx.lineWidth = 1;
      for (let r = 1; r < rows; r++) {
        for (let col = 1; col < cols; col++) {
          const gx = (col / cols) * width;
          const gy = (r / rows) * height;
          const dx = cx - gx;
          const dy = cy - gy;
          const len = Math.hypot(dx, dy) || 1;
          const ux = (dx / len) * 9;
          const uy = (dy / len) * 9;
          ctx.beginPath();
          ctx.moveTo(gx - ux * 0.5, gy - uy * 0.5);
          ctx.lineTo(gx + ux * 0.5, gy + uy * 0.5);
          ctx.stroke();
        }
      }

      ctx.strokeStyle = mutedStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.moveTo(cx - 26, cy);
      ctx.lineTo(cx + 26, cy);
      ctx.moveTo(cx, cy - 26);
      ctx.lineTo(cx, cy + 26);
      ctx.stroke();

      if (dyn.trail.length > 1) {
        for (let i = 1; i < dyn.trail.length; i++) {
          const alpha = (i / dyn.trail.length) * 0.75;
          ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(dyn.trail[i - 1].x, dyn.trail[i - 1].y);
          ctx.lineTo(dyn.trail[i].x, dyn.trail[i].y);
          ctx.stroke();
        }
      }

      const mx = cx + dyn.x;
      const my = cy + dyn.y;
      ctx.strokeStyle = `rgba(${accentRgb}, 0.38)`;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(mx, my);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = palette.success;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx + dyn.vx * 0.16, my + dyn.vy * 0.16);
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(mx, my, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = palette.card;
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    const drawQuantum = (t: number, dt: number) => {
      const accent = palette.accent;
      const accentRgb = palette.accentRgb;
      const barrierFill = `rgba(${palette.foregroundRgb}, 0.045)`;
      const barrierStroke = `rgba(${palette.foregroundRgb}, 0.12)`;

      const q = quantumRef.current;
      if (!prefersReducedMotion) {
        q.center += dt * (0.14 + 0.04 * q.energyLevel);
        if (q.center > 1.18) q.center = -0.18;
      }

      const baselineY = height * 0.65;
      const amp = height * 0.36;

      const barriers = 6;
      const slotW = width / barriers;
      for (let i = 0; i < barriers; i++) {
        const bx = i * slotW + slotW * 0.34;
        const bw = slotW * 0.28;
        const bh = height * 0.45;
        const by = baselineY - bh + 20;

        ctx.fillStyle = barrierFill;
        ctx.strokeStyle = barrierStroke;
        ctx.lineWidth = 1;
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeRect(bx, by, bw, bh);

        ctx.fillStyle = `rgba(${palette.mutedRgb}, 0.42)`;
        ctx.beginPath();
        ctx.arc(bx + bw / 2, height - 20, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = barrierStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, baselineY);
      ctx.lineTo(width, baselineY);
      ctx.stroke();

      const samples = 180;
      const sigma = 0.11;
      ctx.beginPath();
      ctx.moveTo(0, baselineY);
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const px = u * width;
        const env = Math.exp(-Math.pow((u - q.center) / sigma, 2));
        const y = baselineY - env * amp * (0.72 + 0.1 * q.energyLevel);
        ctx.lineTo(px, y);
      }
      ctx.lineTo(width, baselineY);
      ctx.closePath();
      ctx.fillStyle = `rgba(${accentRgb}, 0.14)`;
      ctx.fill();

      ctx.strokeStyle = `rgba(${palette.successRgb}, 0.55)`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const px = u * width;
        const env = Math.exp(-Math.pow((u - q.center) / sigma, 2));
        const phase = (u - q.center) * 42 * q.k - t * 6.5;
        const y = baselineY - env * Math.sin(phase) * (amp * 0.45);
        if (i === 0) ctx.moveTo(px, y);
        else ctx.lineTo(px, y);
      }
      ctx.stroke();

      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const px = u * width;
        const env = Math.exp(-Math.pow((u - q.center) / sigma, 2));
        const phase = (u - q.center) * 42 * q.k - t * 6.5;
        const y = baselineY - env * Math.cos(phase) * (amp * 0.52);
        if (i === 0) ctx.moveTo(px, y);
        else ctx.lineTo(px, y);
      }
      ctx.stroke();
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;
      const elapsed = prefersReducedMotion ? 1.2 : (now - startTime) / 1000;
      elapsedRef.current = elapsed;

      ctx.clearRect(0, 0, width, height);
      drawGrid();

      if (mode === 'waves') {
        drawWaves(elapsed);
      } else if (mode === 'dynamics') {
        drawDynamics(elapsed, dt);
      } else {
        drawQuantum(elapsed, dt);
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (
        prefersReducedMotion ||
        !inViewport ||
        document.visibilityState !== 'visible'
      ) {
        return;
      }
      renderFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (
        !prefersReducedMotion &&
        inViewport &&
        document.visibilityState === 'visible'
      ) {
        if (rafId === 0) {
          prevTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      } else if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    renderFrame(performance.now());
    syncLoop();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      renderFrame(performance.now());
    });
    resizeObserver.observe(container);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
          (entries) => {
            inViewport = entries.some((entry) => entry.isIntersecting);
            syncLoop();
          },
          { threshold: 0.05 },
        )
        : null;
    intersectionObserver?.observe(container);

    const themeObserver = new MutationObserver(() => {
      palette = readCanvasPalette();
      renderFrame(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const onVisibility = () => syncLoop();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [mode, prefersReducedMotion, resolvedTheme]);

  function updatePointer(e: PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    pointerRef.current.active = true;

    if (mode === 'dynamics' && !pointerRef.current.down) {
      dynRef.current.vx += (nx - 0.5) * 14;
      dynRef.current.vy += (ny - 0.5) * 14;
    }
  }

  function handlePointerDown(e: PointerEvent<HTMLCanvasElement>) {
    updatePointer(e);
    pointerRef.current.down = true;
    const { x, y } = pointerRef.current;

    if (mode === 'waves') {
      ripplesRef.current.push({
        x,
        y,
        bornAt: elapsedRef.current,
      });
    } else if (mode === 'dynamics') {
      const rect = e.currentTarget.getBoundingClientRect();
      dynRef.current.x = x * rect.width - rect.width / 2;
      dynRef.current.y = y * rect.height - rect.height / 2;
      dynRef.current.vx = 0;
      dynRef.current.vy = 0;
    } else if (mode === 'quantum') {
      quantumRef.current.center = x;
      quantumRef.current.energyLevel = Math.min(2.6, 0.7 + (1 - y) * 1.9);
      quantumRef.current.k = 2.2 + (1 - y) * 3.4;
    }
  }

  const activeMode = labels.modes[mode];

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      {/* Integrated Bench Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/35 px-3 py-2">
        <div
          role="tablist"
          aria-label={labels.canvasAria}
          className="flex flex-wrap items-center gap-1"
        >
          {MODE_ORDER.map((key, idx) => {
            const selected = key === mode;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMode(key)}
                className={cn(
                  'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0',
                  selected
                    ? 'border border-border bg-background font-medium text-foreground shadow-2xs'
                    : 'border border-transparent text-muted-foreground hover:text-foreground',
                )}
              >
                <span
                  className={cn(
                    'font-sans text-[10px] font-semibold tabular-nums',
                    selected ? 'text-tech-accent' : 'text-muted-foreground',
                  )}
                >
                  0{idx + 1}
                </span>
                <span>{labels.modes[key].label}</span>
              </button>
            );
          })}
        </div>

        <span className="font-sans text-[11px] text-muted-foreground">
          {labels.interactHint}
        </span>
      </div>

      {/* Interactive Canvas Viewport */}
      <div
        ref={containerRef}
        className="relative h-64 w-full bg-background/70 sm:h-72 dark:bg-background/50"
      >
        <canvas
          ref={canvasRef}
          aria-label={labels.canvasAria}
          onPointerMove={updatePointer}
          onPointerDown={handlePointerDown}
          onPointerUp={() => {
            pointerRef.current.down = false;
          }}
          onPointerCancel={() => {
            pointerRef.current.down = false;
            pointerRef.current.active = false;
          }}
          onPointerLeave={() => {
            pointerRef.current.down = false;
            pointerRef.current.active = false;
          }}
          className="block h-full w-full cursor-crosshair touch-pan-y"
        />
      </div>

      {/* Bottom Readout Strip */}
      <div className="border-t border-border bg-muted/25 px-3.5 py-2.5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <span className="font-sans text-xs font-medium text-foreground">
            {activeMode.equation}
          </span>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.06em] text-tech-accent">
              {labels.appliedTechLabel}
            </span>
            <span className="text-muted-foreground">{activeMode.tech}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
