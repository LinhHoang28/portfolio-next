import 'server-only';
import type { Locale } from './config';
import type viDict from './dictionaries/vi.json';

export type Dictionary = typeof viDict;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  vi: () => import('./dictionaries/vi.json').then((m) => m.default),
  en: () => import('./dictionaries/en.json').then((m) => m.default),
};

export const getDictionary = (lang: Locale): Promise<Dictionary> =>
  dictionaries[lang]();
