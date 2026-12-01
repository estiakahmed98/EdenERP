import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("deviations-oos");
export default function Page() {
  return <PharmaPage slug="deviations-oos" />;
}
