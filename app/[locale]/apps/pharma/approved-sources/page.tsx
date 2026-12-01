import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("approved-sources");
export default function Page() {
  return <PharmaPage slug="approved-sources" />;
}
