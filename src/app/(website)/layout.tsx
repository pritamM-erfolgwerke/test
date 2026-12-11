import Link from "next/link";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { Header, SiteInteractions } from "@/components/site-chrome";
import { SiteFooter } from "@/components/site-footer";
import { readSettings } from "@/lib/cms";
import { localizedHref } from "@/lib/locale";
import { requestLocale } from "@/lib/request-locale";
import { safeLink } from "@/lib/urls";

export default async function WebsiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  await connection();
  const locale = await requestLocale();
  const german = locale === "de";
  const settings = await readSettings(locale);
  if (!settings)
    return (
      <main className="mx-auto max-w-site px-gutter py-section">
        <h1 className="text-hero">Cooperion</h1>
        <p>
          {german
            ? "Die Website ist vorübergehend nicht verfügbar."
            : "Website content is temporarily unavailable."}
        </p>
      </main>
    );
  const action =
    settings.mobileAction?.visible &&
    safeLink(settings.mobileAction.destination);
  return (
    <SiteInteractions locale={locale}>
      <a className="skip" href="#main">
        {german ? "Zum Inhalt" : "Skip to content"}
      </a>
      <Header
        siteName={settings.siteName}
        logo={settings.headerLogo}
        navigation={settings.navigation}
        actions={settings.actions}
      />
      {children}
      <SiteFooter settings={settings} />
      {action && (
        <Link
          href={localizedHref(action, locale)}
          className="mobilebar hidden max-[860px]:flex"
        >
          {settings.mobileAction?.label}
        </Link>
      )}
    </SiteInteractions>
  );
}
