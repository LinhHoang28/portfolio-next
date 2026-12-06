'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { Locale } from './config';

export type ClientDict = Record<string, Record<string, string>>;

const I18nContext = createContext<{ lang: Locale; dict: ClientDict } | null>(
  null,
);

export function DictionaryProvider({
  lang,
  dict,
  children,
}: {
  lang: Locale;
  dict: ClientDict;
  children: ReactNode;
}) {
  return (
    <I18nContext.Provider value={{ lang, dict }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside DictionaryProvider');
  }
  const t = (ns: string, key: string) => ctx.dict[ns]?.[key] ?? `${ns}.${key}`;
  return { lang: ctx.lang, t };
}
