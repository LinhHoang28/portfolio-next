import type { Locale } from './config';

export type Localized<T = string> = Record<Locale, T>;

export const pick = <T,>(
  value: Partial<Localized<T>> & { en: T },
  lang: Locale,
): T => value[lang] ?? value.en;
