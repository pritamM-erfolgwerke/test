import type { Media } from './content-types';

export function queryString(query: Record<string, string | string[] | undefined>, key: string) {
  const value = query[key];
  return typeof value === 'string' ? value.trim().slice(0, 1000) : undefined;
}

export function safeLink(value?: string | null) {
  if (!value) return undefined;
  const link = value.trim();
  if (/[\u0000-\u001f\u007f\\]/.test(link)) return undefined;
  if (link.startsWith('#') || /^\/(?!\/)/.test(link)) return link;
  try {
    const url = new URL(link);
    if (['https:', 'mailto:', 'tel:'].includes(url.protocol) && !url.username && !url.password) return link;
  } catch {
    return undefined;
  }
}

export const uploadName = /^[a-z0-9_.-]+\.(?:avif|webp|png|jpe?g|gif|pdf)$/i;

export function mediaPath(media?: Media | null) {
  if (!media?.url.startsWith('/uploads/')) return undefined;
  const name = media.url.slice('/uploads/'.length);
  return uploadName.test(name) && !name.startsWith('.') ? '/media/' + name : undefined;
}

export function contactPath(type: string, values: Record<string, string | null | undefined> = {}) {
  const query = new URLSearchParams({ type });
  for (const [key, value] of Object.entries(values)) if (value) query.set(key, value);
  return '/contact?' + query.toString() + '#request';
}
