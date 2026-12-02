import FreightForwardingSectorPage, { freightSectorMetadata } from "@/components/industries/freight-forwarding-sector";

export const generateMetadata = () => freightSectorMetadata("pharmaceuticals-healthcare");

export default function Page() {
  return <FreightForwardingSectorPage slug="pharmaceuticals-healthcare" />;
}
