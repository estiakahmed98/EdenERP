import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("validation-training");
export default function Page() {
  return <PharmaPage slug="validation-training" />;
}
