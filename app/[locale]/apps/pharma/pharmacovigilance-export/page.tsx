import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () =>
  pharmaMetadata("pharmacovigilance-export");
export default function Page() {
  return <PharmaPage slug="pharmacovigilance-export" />;
}
