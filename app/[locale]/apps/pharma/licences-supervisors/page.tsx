import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("licences-supervisors");
export default function Page() {
  return <PharmaPage slug="licences-supervisors" />;
}
