import FreightForwardingSectorPage, { freightSectorMetadata } from "@/components/industries/freight-forwarding-sector";

export const generateMetadata = () => freightSectorMetadata("infrastructure-heavy-machinery");

export default function Page() {
  return <FreightForwardingSectorPage slug="infrastructure-heavy-machinery" />;
}
