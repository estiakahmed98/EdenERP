import PharmaIndustryPage, { pharmaIndustryMetadata } from "@/components/industries/pharma-industry";

export const generateMetadata = () => pharmaIndustryMetadata("homeopathic-medicine");

export default function Page() {
  return <PharmaIndustryPage slug="homeopathic-medicine" />;
}
