import MillPage, { millMetadata } from "@/components/feed-mill/page";

export const generateMetadata = () => millMetadata("intake");

export default function Page() {
  return <MillPage slug="intake" />;
}
