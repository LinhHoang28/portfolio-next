import type { Locale } from '@/i18n/config';

/** Formats `YYYY-MM` with locale month/year, or returns year-only strings as-is. */
export function formatYearMonth(ym: string, lang: Locale): string {
  const [y, m] = ym.split('-').map(Number);
  if (!y || !m) return ym;
  return new Intl.DateTimeFormat(lang, {
    month: 'short',
    year: 'numeric',
  }).format(new Date(y, m - 1, 1));
}

/** Formats a start–end date range with optional present or expected graduation suffix. */
export function formatPeriod(
  start: string,
  end: string | null | undefined,
  lang: Locale,
  presentLabel: string,
  expectedLabel?: string,
): string {
  const startText = formatYearMonth(start, lang);
  if (!end || end === 'present') {
    return `${startText} – ${presentLabel}`;
  }
  const endText = formatYearMonth(end, lang);
  return expectedLabel
    ? `${startText} – ${endText} (${expectedLabel})`
    : `${startText} – ${endText}`;
}
