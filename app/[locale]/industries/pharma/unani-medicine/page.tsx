import PharmaIndustryPage, { pharmaIndustryMetadata } from "@/components/industries/pharma-industry";

export const generateMetadata = () => pharmaIndustryMetadata("unani-medicine");

export default function Page() {
  return <PharmaIndustryPage slug="unani-medicine" />;
}
