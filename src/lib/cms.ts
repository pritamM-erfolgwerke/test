import 'server-only';
import { cache } from 'react';
import type { PageContent, PageKey, Settings } from './content-types';
import type { WebsiteLocale } from './locale';

export const siteUrl = () => new URL(process.env.COOPERION_SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000');
export const cmsUrl = () => new URL(process.env.STRAPI_URL || 'http://localhost:1337');

export async function cmsFetch(path: string, options: RequestInit = {}, timeout = 9000) {
  return fetch(new URL('/api/website' + path, cmsUrl()), {
    ...options, signal: AbortSignal.timeout(timeout),
  });
}

export async function read<T>(path: string) {
  const token = process.env.STRAPI_READ_TOKEN;
  if (!token) return null;
  const response = await cmsFetch(path, {
    headers: { 'x-cooperion-service': token },
    next: { revalidate: 60, tags: ['website-content'] },
  });
  if (!response.ok) throw new Error('Published website content is temporarily unavailable.');
  const result: { data: T | null } = await response.json();
  return result.data;
}

export const readSettings = cache((locale: WebsiteLocale) => read<Settings>('/settings?locale=' + locale));
export const readPage = cache((page: PageKey, locale: WebsiteLocale) => read<PageContent>(`/pages/${page}?locale=${locale}`));

export function serviceHeaders(client?: string) {
  return {
    'content-type': 'application/json',
    'x-cooperion-service': process.env.STRAPI_FORM_TOKEN ?? '',
    ...(client && { 'x-cooperion-client': client }),
  };
}
