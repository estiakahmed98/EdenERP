import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("packaging-instructions");
export default function Page() {
  return <PharmaPage slug="packaging-instructions" />;
}
