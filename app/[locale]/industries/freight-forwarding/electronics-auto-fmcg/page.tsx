import FreightForwardingSectorPage, { freightSectorMetadata } from "@/components/industries/freight-forwarding-sector";

export const generateMetadata = () => freightSectorMetadata("electronics-auto-fmcg");

export default function Page() {
  return <FreightForwardingSectorPage slug="electronics-auto-fmcg" />;
}
