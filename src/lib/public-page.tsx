import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { readPage, readSettings, siteUrl } from './cms';
import type { PageKey, Settings } from './content-types';
import { mediaPath } from './urls';
import { pagePath } from './locale';
import { requestLocale } from './request-locale';

export async function pageMetadata(page: PageKey): Promise<Metadata> {
  await connection();
  const locale = await requestLocale();
  const [content, settings] = await Promise.all([readPage(page, locale), readSettings(locale)]);
  if (!content?.page) return { title: settings?.siteName || 'Cooperion', robots: { index: false } };
  const { title, description, shareImage } = content.page;
  const canonical = pagePath(page, content.page.locale);
  const image = mediaPath(shareImage || settings?.shareImage);
  const favicon = mediaPath(settings?.favicon) || '/brand/favicon.png';
  return {
    title, description, alternates: { canonical }, icons: { icon: favicon },
    openGraph: { type: 'website', title, description: description ?? undefined, url: canonical, locale: content.page.locale === 'de' ? 'de_DE' : 'en_US', siteName: settings?.siteName, images: image ? [image] : undefined },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description: description ?? undefined, images: image ? [image] : undefined },
  };
}

export async function getPublicPage(key: PageKey) {
  const locale = await requestLocale();
  const [content, settings] = await Promise.all([readPage(key, locale), readSettings(locale)]);
  if (!settings) return null;
  if (!content?.page) notFound();
  return { ...content, page: content.page, settings, locale };
}

export function OrganizationMetadata({ siteName, headerLogo }: Pick<Settings, 'siteName' | 'headerLogo'>) {
  const organization = {
    '@context': 'https://schema.org', '@type': 'Organization', name: siteName, url: siteUrl().origin,
    logo: new URL(mediaPath(headerLogo) || '/brand/logo.webp', siteUrl()).href,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(organization).replace(/</g, '\\u003c'),
  }} />;
}
