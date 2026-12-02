import FreightForwardingSectorPage, { freightSectorMetadata } from "@/components/industries/freight-forwarding-sector";

export const generateMetadata = () => freightSectorMetadata("leather-footwear");

export default function Page() {
  return <FreightForwardingSectorPage slug="leather-footwear" />;
}
