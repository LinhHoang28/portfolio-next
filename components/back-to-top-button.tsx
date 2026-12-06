'use client';

import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BackToTopButton({ label }: { label: string }) {
  function scrollToTop() {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={scrollToTop}
      className="group cursor-pointer gap-1.5 text-xs text-muted-foreground hover:text-foreground"
    >
      <span>{label}</span>
      <ArrowUp className="size-3.5 transition-transform duration-150 ease-out group-hover:-translate-y-0.5" />
    </Button>
  );
}
