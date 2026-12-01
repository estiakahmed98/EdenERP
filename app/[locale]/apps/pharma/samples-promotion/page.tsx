import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("samples-promotion");
export default function Page() {
  return <PharmaPage slug="samples-promotion" />;
}
