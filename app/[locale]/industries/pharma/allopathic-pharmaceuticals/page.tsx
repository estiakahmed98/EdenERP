import PharmaIndustryPage, { pharmaIndustryMetadata } from "@/components/industries/pharma-industry";

export const generateMetadata = () => pharmaIndustryMetadata("allopathic-pharmaceuticals");

export default function Page() {
  return <PharmaIndustryPage slug="allopathic-pharmaceuticals" />;
}
