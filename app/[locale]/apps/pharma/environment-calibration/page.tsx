import { PharmaPage, pharmaMetadata } from "@/components/pharma/page";
export const generateMetadata = () => pharmaMetadata("environment-calibration");
export default function Page() {
  return <PharmaPage slug="environment-calibration" />;
}
