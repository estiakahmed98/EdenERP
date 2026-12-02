import FreightForwardingSectorPage, { freightSectorMetadata } from "@/components/industries/freight-forwarding-sector";

export const generateMetadata = () => freightSectorMetadata("agro-frozen-food");

export default function Page() {
  return <FreightForwardingSectorPage slug="agro-frozen-food" />;
}
