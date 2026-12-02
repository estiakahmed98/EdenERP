import FreightForwardingSectorPage, { freightSectorMetadata } from "@/components/industries/freight-forwarding-sector";

export const generateMetadata = () => freightSectorMetadata("ecommerce-cross-border");

export default function Page() {
  return <FreightForwardingSectorPage slug="ecommerce-cross-border" />;
}
