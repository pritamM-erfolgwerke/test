import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { siteUrl } from "@/lib/cms";
import { requestLocale } from "@/lib/request-locale";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: "Cooperion",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang={await requestLocale()}>
      <body>{children}</body>
    </html>
  );
}
