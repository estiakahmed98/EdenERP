import MillPage, { millMetadata } from "@/components/feed-mill/page";

export const generateMetadata = () => millMetadata("dealers");

export default function Page() {
  return <MillPage slug="dealers" />;
}
