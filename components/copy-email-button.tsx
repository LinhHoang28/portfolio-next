'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/dictionary-provider';
import { cn } from '@/lib/utils';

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

  const label = copied ? t('ui', 'copied') : t('ui', 'copyEmail');

  return (
    <div className="inline-flex shrink-0 items-center">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={handleCopy}
        aria-label={label}
        title={label}
        className={cn(
          'size-10 cursor-pointer text-muted-foreground hover:text-foreground sm:size-8',
          copied && 'text-emerald-700 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-400',
        )}
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? t('ui', 'copied') : ''}
      </span>
    </div>
  );
}
