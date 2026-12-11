import 'server-only';
import { headers } from 'next/headers';
import { siteUrl } from './cms';

export function sameOrigin(origin: string | null) {
  return origin === siteUrl().origin;
}

export function clientAddress(values: Headers) {
  // The production proxy replaces this header. Direct local traffic shares
  // the local address bucket.
  return process.env.TRUST_PROXY === 'true' ? values.get('x-cooperion-client') ?? 'unknown' : 'local';
}

export async function mutationHeaders() {
  const values = await headers();
  if (!sameOrigin(values.get('origin'))) throw new Error('Invalid request origin.');
  return values;
}
