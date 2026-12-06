'use client';

import { Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/dictionary-provider';

export function PrintResumeButton() {
  const { t } = useI18n();

  return (
    <Button
      type="button"
      size="sm"
      className="cursor-pointer print:hidden"
      onClick={() => window.print()}
    >
      <Printer className="size-4" />
      {t('ui', 'printPdf')}
    </Button>
  );
}
