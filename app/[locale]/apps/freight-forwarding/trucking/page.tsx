import FreightPage, { freightMetadata } from "@/components/freight/page";

export const generateMetadata = () => freightMetadata("trucking");

export default function Page() {
  return <FreightPage slug="trucking" />;
}
