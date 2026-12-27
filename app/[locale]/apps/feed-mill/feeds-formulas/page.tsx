import MillPage, { millMetadata } from "@/components/feed-mill/page";

export const generateMetadata = () => millMetadata("feeds-formulas");

export default function Page() {
  return <MillPage slug="feeds-formulas" />;
}
