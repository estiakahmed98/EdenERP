import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("signatures-audit-trail");
export default function Page() {
  return <PharmaPage slug="signatures-audit-trail" />;
}
