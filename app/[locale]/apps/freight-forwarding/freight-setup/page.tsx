import FreightPage, { freightMetadata } from "@/components/freight/page";

export const generateMetadata = () => freightMetadata("freight-setup");

export default function Page() {
  return <FreightPage slug="freight-setup" />;
}
