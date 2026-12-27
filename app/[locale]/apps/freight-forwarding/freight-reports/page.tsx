import FreightPage, { freightMetadata } from "@/components/freight/page";

export const generateMetadata = () => freightMetadata("freight-reports");

export default function Page() {
  return <FreightPage slug="freight-reports" />;
}
