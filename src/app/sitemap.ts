import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { routes } from "@/lib/content-types";
import { readPage, siteUrl } from "@/lib/cms";
import { pagePath } from "@/lib/locale";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const pages = await Promise.all(
    routes.flatMap((route) =>
      (["en", "de"] as const).map(async (locale) => ({
        url: new URL(pagePath(route, locale), siteUrl()).href,
        published: (await readPage(route, locale))?.page?.locale === locale,
      })),
    ),
  );
  return pages.filter((page) => page.published).map(({ url }) => ({ url }));
}
