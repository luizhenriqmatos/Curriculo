import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale } from "@/content/portfolio";
import { getPortfolioMetadata } from "@/content/metadata";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pt" }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return getPortfolioMetadata(locale);
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale === "pt" ? "pt-BR" : "en"}><body>{children}</body></html>;
}
