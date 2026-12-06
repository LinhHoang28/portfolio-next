import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, hasLocale, locales } from '@/i18n/config';

function pickLocale(req: NextRequest) {
  const cookie = req.cookies.get('NEXT_LOCALE')?.value;
  if (cookie && hasLocale(cookie)) return cookie;

  const header = req.headers.get('accept-language') ?? '';
  for (const part of header.split(',')) {
    const tag = part.split(';')[0].trim().toLowerCase().split('-')[0];
    if (hasLocale(tag)) return tag;
  }

  return defaultLocale;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasPrefix = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasPrefix) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/${pickLocale(req)}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Bỏ qua api, _next và mọi đường dẫn có dấu chấm (favicon, .pdf, sitemap.xml, robots.txt, manifest, ảnh)
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
