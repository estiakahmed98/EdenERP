import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("narcotics");
export default function Page() {
  return <PharmaPage slug="narcotics" />;
}
