import PharmaIndustryPage, { pharmaIndustryMetadata } from "@/components/industries/pharma-industry";

export const generateMetadata = () => pharmaIndustryMetadata("veterinary-animal-pharma");

export default function Page() {
  return <PharmaIndustryPage slug="veterinary-animal-pharma" />;
}
