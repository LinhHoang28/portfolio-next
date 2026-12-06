'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/dictionary-provider';

export function CopyEmailButton({ email }: { email: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="inline-flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleCopy}
        className="cursor-pointer"
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
        <span>{copied ? t('ui', 'copied') : t('ui', 'copyEmail')}</span>
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? t('ui', 'copied') : ''}
      </span>
    </div>
  );
}
