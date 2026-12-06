import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { fontVariables } from '@/app/fonts';
import '../globals.css';
import { hasLocale, locales, localeMeta } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { DictionaryProvider } from '@/i18n/dictionary-provider';
import { pick } from '@/i18n/localized';
import { ThemeProvider } from '@/components/theme-provider';
import { SiteHeader } from '@/components/header/site-header';
import { SiteFooter } from '@/components/site-footer';
import { profile } from '@/content/profile';
import { site } from '@/content/site';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfbfc' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const siteTitle = `${profile.displayName} — ${pick(profile.title, lang)}`;
  const description = pick(profile.summary, lang);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: siteTitle,
      template: `%s · ${profile.displayName}`,
    },
    description,
    openGraph: {
      type: 'website',
      locale: localeMeta[lang].ogLocale,
      siteName: siteTitle,
    },
  };
}

export default async function LangRootLayout({
  children,
  modal,
  params,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={`font-sans ${fontVariables}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <DictionaryProvider
            lang={lang}
            dict={{
              nav: dict.nav,
              ui: dict.ui,
              contact: dict.contact,
              lab: dict.lab,
              palette: dict.palette,
              notFound: dict.notFound,
              error: dict.error,
            }}
          >
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
            >
              {dict.nav.skipToContent}
            </a>
            <SiteHeader lang={lang} dict={dict} />
            <div id="main-content" className="flex-1">
              {children}
            </div>
            {modal}
            <SiteFooter lang={lang} dict={dict} />
          </DictionaryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
