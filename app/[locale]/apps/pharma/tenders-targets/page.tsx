import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("tenders-targets");
export default function Page() {
  return <PharmaPage slug="tenders-targets" />;
}
