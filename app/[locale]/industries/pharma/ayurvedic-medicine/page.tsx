import PharmaIndustryPage, { pharmaIndustryMetadata } from "@/components/industries/pharma-industry";

export const generateMetadata = () => pharmaIndustryMetadata("ayurvedic-medicine");

export default function Page() {
  return <PharmaIndustryPage slug="ayurvedic-medicine" />;
}
