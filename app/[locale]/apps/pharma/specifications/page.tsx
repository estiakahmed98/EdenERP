import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("specifications");
export default function Page() {
  return <PharmaPage slug="specifications" />;
}
