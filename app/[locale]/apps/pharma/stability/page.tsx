import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("stability");
export default function Page() {
  return <PharmaPage slug="stability" />;
}
