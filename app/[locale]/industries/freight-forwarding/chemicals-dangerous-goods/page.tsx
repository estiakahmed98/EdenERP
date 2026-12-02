import FreightForwardingSectorPage, { freightSectorMetadata } from "@/components/industries/freight-forwarding-sector";

export const generateMetadata = () => freightSectorMetadata("chemicals-dangerous-goods");

export default function Page() {
  return <FreightForwardingSectorPage slug="chemicals-dangerous-goods" />;
}
