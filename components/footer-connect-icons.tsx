'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/brand-icons';
import { useI18n } from '@/i18n/dictionary-provider';
import { cn } from '@/lib/utils';

const ICON_BUTTON_BASE =
  'group relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/[0.06] text-blue-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 active:scale-[0.98] dark:bg-blue-500/10 dark:text-blue-400 dark:hover:border-blue-500 dark:hover:bg-blue-500 dark:hover:text-zinc-950';

const TOOLTIP_BASE =
  'pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[11px] font-medium text-foreground opacity-0 shadow-xs transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100';

export function FooterConnectIcons({
  email,
  github,
  linkedin,
  copiedLabel,
}: {
  email: string | null;
  github: string;
  linkedin: string | null;
  copiedLabel: string;
}) {
  const { t } = useI18n();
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
    if (!email) return;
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

  return (
    <div className="flex items-center gap-3">
      {email && (
        <>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? copiedLabel : t('ui', 'copyEmail')}
            title={copied ? copiedLabel : t('ui', 'copyEmail')}
            className={cn(
              ICON_BUTTON_BASE,
              copied &&
                'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 hover:border-emerald-500/40 hover:bg-emerald-500/15 hover:text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/20 dark:hover:text-emerald-400',
            )}
          >
            {copied ? (
              <Check className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Mail className="h-5 w-5" strokeWidth={1.75} />
            )}
            <span
              aria-hidden="true"
              className={cn(
                TOOLTIP_BASE,
                copied &&
                  'border-emerald-500/30 text-emerald-600 opacity-100 dark:text-emerald-400',
              )}
            >
              {copied ? copiedLabel : t('ui', 'copyEmail')}
            </span>
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? copiedLabel : ''}
          </span>
        </>
      )}

      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className={ICON_BUTTON_BASE}
        >
          <GitHubIcon className="h-5 w-5" />
          <span aria-hidden="true" className={TOOLTIP_BASE}>
            GitHub
          </span>
        </a>
      )}

      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className={ICON_BUTTON_BASE}
        >
          <LinkedInIcon className="h-5 w-5" />
          <span aria-hidden="true" className={TOOLTIP_BASE}>
            LinkedIn
          </span>
        </a>
      )}
    </div>
  );
}
