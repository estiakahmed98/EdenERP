import MillPage, { millMetadata } from "@/components/feed-mill/page";

export const generateMetadata = () => millMetadata("feed-setup");

export default function Page() {
  return <MillPage slug="feed-setup" />;
}
