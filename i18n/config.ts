export const locales = ['vi', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'vi';

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const localeMeta: Record<
  Locale,
  { label: string; ogLocale: string; hreflang: string }
> = {
  vi: { label: 'Tiếng Việt', ogLocale: 'vi_VN', hreflang: 'vi' },
  en: { label: 'English', ogLocale: 'en_US', hreflang: 'en' },
};
