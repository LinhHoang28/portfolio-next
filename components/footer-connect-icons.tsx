'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/brand-icons';
import { useI18n } from '@/i18n/dictionary-provider';
import { cn } from '@/lib/utils';

const ICON_BUTTON_BASE =
  'group relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background/85 text-foreground/90 transition-colors duration-150 hover:border-tech-accent hover:bg-tech-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97] sm:h-9 sm:w-9 dark:bg-card/85 dark:hover:border-tech-accent dark:hover:bg-tech-accent dark:hover:text-zinc-950';

const TOOLTIP_BASE =
  'pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm border border-border bg-card px-2 py-0.5 font-sans text-[11px] font-medium text-foreground opacity-0 shadow-xs transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100';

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
    <div className="mt-3.5 flex items-center gap-2">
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
                TOOLTIP_BASE,
                copied &&
                  'border-emerald-600/35 text-emerald-700 opacity-100 dark:text-emerald-400',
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
          <GitHubIcon className="h-4 w-4" />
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
          <LinkedInIcon className="h-4 w-4" />
          <span aria-hidden="true" className={TOOLTIP_BASE}>
            LinkedIn
          </span>
        </a>
      )}
    </div>
  );
}
