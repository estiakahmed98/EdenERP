import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("field-force");
export default function Page() {
  return <PharmaPage slug="field-force" />;
}
