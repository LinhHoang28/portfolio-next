'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FooterCopyEmailButton({
  email,
  copyLabel,
  copiedLabel,
  buttonClassName,
  tooltipClassName,
}: {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  buttonClassName: string;
  tooltipClassName: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const label = copied ? copiedLabel : copyLabel;

  return (
    <>
      <button
        type="button"
        onClick={handleCopyEmail}
        aria-label={label}
        title={label}
        className={cn(
          buttonClassName,
          copied &&
            'border-emerald-600/35 bg-emerald-500/15 text-emerald-700 hover:border-emerald-600/45 hover:bg-emerald-500/20 hover:text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400 dark:hover:border-emerald-500/45 dark:hover:bg-emerald-500/20 dark:hover:text-emerald-400',
        )}
      >
        {copied ? (
          <Check className="h-4 w-4" strokeWidth={1.9} />
        ) : (
          <Mail className="h-4 w-4" strokeWidth={1.8} />
        )}
        <span
          aria-hidden="true"
          className={cn(
            tooltipClassName,
            copied &&
              'border-emerald-600/35 text-emerald-700 opacity-100 dark:text-emerald-400',
          )}
        >
          {label}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? copiedLabel : ''}
      </span>
    </>
  );
}
