'use client';

import { useEffect, useRef } from 'react';

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (media.matches) {
        bar.style.transform = 'scaleX(0)';
        return;
      }
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0
          ? Math.max(0, Math.min(1, window.scrollY / scrollable))
          : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const schedule = () => {
      if (media.matches) return;
      if (rafId === 0) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    media.addEventListener('change', update);

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      media.removeEventListener('change', update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden motion-reduce:hidden print:hidden"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-tech-accent will-change-transform motion-reduce:transition-none"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
