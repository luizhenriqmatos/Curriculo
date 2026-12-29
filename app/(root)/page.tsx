import Portfolio from "@/components/Portfolio";
import { getPortfolioMetadata } from "@/content/metadata";
export const metadata = getPortfolioMetadata("en");
export default function Page() {
  return <Portfolio locale="en" />;
}
