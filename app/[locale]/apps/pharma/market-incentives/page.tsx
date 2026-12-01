import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("market-incentives");
export default function Page() {
  return <PharmaPage slug="market-incentives" />;
}
