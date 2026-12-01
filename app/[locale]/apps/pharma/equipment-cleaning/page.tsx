import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("equipment-cleaning");
export default function Page() {
  return <PharmaPage slug="equipment-cleaning" />;
}
