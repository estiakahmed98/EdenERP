import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("batch-records");
export default function Page() {
  return <PharmaPage slug="batch-records" />;
}
