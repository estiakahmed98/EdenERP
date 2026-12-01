import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("gmp-capa");
export default function Page() {
  return <PharmaPage slug="gmp-capa" />;
}
