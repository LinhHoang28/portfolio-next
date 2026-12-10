import localFont from 'next/font/local';

export const fontSans = localFont({
  src: [
    { path: './fonts/be-vietnam-pro-400.ttf', weight: '400', style: 'normal' },
    { path: './fonts/be-vietnam-pro-500.ttf', weight: '500', style: 'normal' },
    { path: './fonts/be-vietnam-pro-600.ttf', weight: '600', style: 'normal' },
    { path: './fonts/be-vietnam-pro-700.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-be-vietnam',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
});

export const fontMono = localFont({
  src: [
    { path: './fonts/jetbrains-mono-400.ttf', weight: '400', style: 'normal' },
    { path: './fonts/jetbrains-mono-500.ttf', weight: '500', style: 'normal' },
    { path: './fonts/jetbrains-mono-600.ttf', weight: '600', style: 'normal' },
  ],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: true,
});

export const fontVariables = `${fontSans.variable} ${fontMono.variable}`;
