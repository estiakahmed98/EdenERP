import FreightPage, { freightMetadata } from "@/components/freight/page";

export const generateMetadata = () => freightMetadata("freight-jobs");

export default function Page() {
  return <FreightPage slug="freight-jobs" />;
}
