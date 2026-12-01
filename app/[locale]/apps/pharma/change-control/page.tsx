import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("change-control");
export default function Page() {
  return <PharmaPage slug="change-control" />;
}
