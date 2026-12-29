import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Luiz Matos | Software Developer",
  description: "Backend and applied AI. Selected engineering projects and current focus.",
  robots: { index: false, follow: true },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
