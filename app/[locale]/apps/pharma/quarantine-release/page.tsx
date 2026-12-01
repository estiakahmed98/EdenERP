import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("quarantine-release");
export default function Page() {
  return <PharmaPage slug="quarantine-release" />;
}
