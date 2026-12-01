import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("master-formulas");
export default function Page() {
  return <PharmaPage slug="master-formulas" />;
}
