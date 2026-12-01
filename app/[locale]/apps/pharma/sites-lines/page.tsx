import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("sites-lines");
export default function Page() {
  return <PharmaPage slug="sites-lines" />;
}
