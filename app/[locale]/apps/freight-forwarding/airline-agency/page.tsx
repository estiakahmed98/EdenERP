import FreightPage, { freightMetadata } from "@/components/freight/page";

export const generateMetadata = () => freightMetadata("airline-agency");

export default function Page() {
  return <FreightPage slug="airline-agency" />;
}
