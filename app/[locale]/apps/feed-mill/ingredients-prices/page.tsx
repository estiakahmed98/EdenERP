import MillPage, { millMetadata } from "@/components/feed-mill/page";

export const generateMetadata = () => millMetadata("ingredients-prices");

export default function Page() {
  return <MillPage slug="ingredients-prices" />;
}
