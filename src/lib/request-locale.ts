import 'server-only';
import { headers } from 'next/headers';
import { cache } from 'react';
import { localeHeader, type WebsiteLocale } from './locale';

export const requestLocale = cache(async (): Promise<WebsiteLocale> =>
  (await headers()).get(localeHeader) === 'de' ? 'de' : 'en');
