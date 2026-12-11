import { NextResponse, type NextRequest } from 'next/server';
import { isPublicPath, localeHeader, withoutLocale } from '@/lib/locale';

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const englishPath = withoutLocale(pathname);
  const german = englishPath !== pathname && isPublicPath(englishPath);
  const headers = new Headers(request.headers);
  headers.set(localeHeader, german ? 'de' : 'en');
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/', '/about', '/products', '/solutions', '/members', '/contact', '/privacy', '/terms', '/de/:path*', '/admin/:path*'],
};
