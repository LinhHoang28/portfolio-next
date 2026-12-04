'use client';

import { Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PrintResumeButton() {
  return (
    <Button
      type="button"
      size="sm"
      className="cursor-pointer print:hidden"
      onClick={() => window.print()}
    >
      <Printer className="size-4" />
      In / Lưu PDF
    </Button>
  );
}
