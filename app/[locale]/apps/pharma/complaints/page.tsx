import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("complaints");
export default function Page() {
  return <PharmaPage slug="complaints" />;
}
