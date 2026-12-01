import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("recalls");
export default function Page() {
  return <PharmaPage slug="recalls" />;
}
