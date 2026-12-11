import { routes, type PageKey } from './content-types';

export type WebsiteLocale = 'en' | 'de';
export const localeHeader = 'x-cooperion-locale';
const paths = new Set(routes.map(route => route === 'index' ? '/' : '/' + route));

export function withoutLocale(path: string) {
  return path === '/de' ? '/' : path.startsWith('/de/') ? path.slice(3) : path;
}

export function isPublicPath(path: string) {
  return paths.has(path);
}

export function localizedPath(path: string, locale: WebsiteLocale) {
  const canonical = withoutLocale(path);
  return locale === 'de' ? (canonical === '/' ? '/de' : '/de' + canonical) : canonical;
}

export function localizedHref(href: string, locale: WebsiteLocale) {
  const pathname = href.split(/[?#]/, 1)[0];
  return isPublicPath(withoutLocale(pathname)) ? localizedPath(pathname, locale) + href.slice(pathname.length) : href;
}

export const pagePath = (page: PageKey, locale: WebsiteLocale) => localizedPath(page === 'index' ? '/' : '/' + page, locale);
