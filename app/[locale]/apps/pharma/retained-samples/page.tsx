import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("retained-samples");
export default function Page() {
  return <PharmaPage slug="retained-samples" />;
}
