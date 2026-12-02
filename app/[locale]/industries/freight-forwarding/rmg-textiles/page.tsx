import FreightForwardingSectorPage, { freightSectorMetadata } from "@/components/industries/freight-forwarding-sector";

export const generateMetadata = () => freightSectorMetadata("rmg-textiles");

export default function Page() {
  return <FreightForwardingSectorPage slug="rmg-textiles" />;
}
