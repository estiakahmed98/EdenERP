import FreightPage, { freightMetadata } from "@/components/freight/page";

export const generateMetadata = () => freightMetadata("removals");

export default function Page() {
  return <FreightPage slug="removals" />;
}
