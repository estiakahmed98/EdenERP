import FreightPage, { freightMetadata } from "@/components/freight/page";

export const generateMetadata = () => freightMetadata("masters");

export default function Page() {
  return <FreightPage slug="masters" />;
}
