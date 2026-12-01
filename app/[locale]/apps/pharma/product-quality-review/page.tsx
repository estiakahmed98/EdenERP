import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("product-quality-review");
export default function Page() {
  return <PharmaPage slug="product-quality-review" />;
}
