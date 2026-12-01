import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("pharma-settings");
export default function Page() {
  return <PharmaPage slug="pharma-settings" />;
}
