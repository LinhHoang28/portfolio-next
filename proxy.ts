import { NextResponse, type NextRequest } from 'next/server';
import { getVisibleProjects } from '@/content/projects';
import { site } from '@/content/site';
import { defaultLocale, hasLocale, locales } from '@/i18n/config';

const visibleProjectSlugs = new Set(getVisibleProjects().map((p) => p.slug));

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
  if (!hasPrefix) {
    const url = req.nextUrl.clone();
    url.pathname = `/${pickLocale(req)}${pathname === '/' ? '' : pathname}`;
    return NextResponse.redirect(url);
  }

  const normalized = pathname.replace(/\/+$/, '');
  const [, lang, ...segments] = normalized.split('/');

  // Rewrite unknown [slug] (and disabled feature routes) to a 404 before Suspense streaming sends HTTP 200
  if (segments[0] === 'projects' && segments.length === 2) {
    let slug: string | null = null;
    try {
      slug = decodeURIComponent(segments[1]);
    } catch {
      slug = null;
    }
    if (!slug || !visibleProjectSlugs.has(slug)) {
      const url = req.nextUrl.clone();
      url.pathname = `/${lang}/__not-found`;
      return NextResponse.rewrite(url, { status: 404 });
    }
  }

  if (
    segments.length === 1 &&
    ((segments[0] === 'lab' && !site.features.lab) ||
      (segments[0] === 'contact' && !site.features.contact))
  ) {
    const url = req.nextUrl.clone();
    url.pathname = `/${lang}/__not-found`;
    return NextResponse.rewrite(url, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
 
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
