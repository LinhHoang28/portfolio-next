import localFont from 'next/font/local';

const plusJakartaVi = localFont({
  src: './fonts/plus-jakarta-sans-vietnamese-wght-normal.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  preload: true,
  variable: '--font-sans-vi',
  adjustFontFallback: false,
});

const plusJakartaLatin = localFont({
  src: './fonts/plus-jakarta-sans-latin-wght-normal.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  preload: true,
  variable: '--font-sans-latin',
  adjustFontFallback: 'Arial',
});

const jetbrainsMonoVi = localFont({
  src: './fonts/jetbrains-mono-vietnamese-wght-normal.woff2',
  weight: '100 800',
  style: 'normal',
  display: 'swap',
  preload: false,
  variable: '--font-mono-vi',
  adjustFontFallback: false,
});

const jetbrainsMonoLatin = localFont({
  src: './fonts/jetbrains-mono-latin-wght-normal.woff2',
  weight: '100 800',
  style: 'normal',
  display: 'swap',
  preload: true,
  variable: '--font-mono-latin',
  adjustFontFallback: false,
});

export const fontVariables = [
  plusJakartaVi.variable,
  plusJakartaLatin.variable,
  jetbrainsMonoVi.variable,
  jetbrainsMonoLatin.variable,
].join(' ');
