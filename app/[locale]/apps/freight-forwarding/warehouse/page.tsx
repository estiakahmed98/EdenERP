import FreightPage, { freightMetadata } from "@/components/freight/page";

export const generateMetadata = () => freightMetadata("warehouse");

export default function Page() {
  return <FreightPage slug="warehouse" />;
}
