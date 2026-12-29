import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { copy, isLocale } from "@/content/portfolio";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pt" }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  return {
    title: "Luiz Matos | " + t.role,
    description: t.description,
    authors: [{ name: "Luiz Henrique Matos" }],
    robots: { index: false, follow: true },
    openGraph: { type: "website", title: "Luiz Matos | " + t.role, description: t.description, locale: locale === "en" ? "en_US" : "pt_BR" },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale === "pt" ? "pt-BR" : "en"}><body>{children}</body></html>;
}
