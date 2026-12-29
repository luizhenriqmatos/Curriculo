import type { Metadata } from "next";
import { copy, type Locale } from "./portfolio";
export const siteOrigin = "https://luizmatos.vercel.app";
export const isProduction = process.env.VERCEL_ENV === "production";
export function getPortfolioMetadata(locale: Locale): Metadata {
  const t = copy[locale];
  const path = locale === "pt" ? "/pt/" : "/";
  return {
    metadataBase: new URL(siteOrigin),
    title: "Luiz Matos | " + t.role,
    description: t.description,
    authors: [{ name: "Luiz Henrique Matos" }],
    alternates: {
      canonical: path,
      languages: { en: "/", "pt-BR": "/pt/", "x-default": "/" },
    },
    robots: { index: isProduction, follow: true },
    openGraph: {
      type: "website", title: "Luiz Matos | " + t.role,
      description: t.description, locale: locale === "en" ? "en_US" : "pt_BR",
      siteName: "Luiz Matos", url: path,
    },
  };
}
