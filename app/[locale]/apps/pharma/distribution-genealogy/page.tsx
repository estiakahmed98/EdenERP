import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("distribution-genealogy");
export default function Page() {
  return <PharmaPage slug="distribution-genealogy" />;
}
