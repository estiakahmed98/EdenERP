import MillPage, { millMetadata } from "@/components/feed-mill/page";

export const generateMetadata = () => millMetadata("lots-trace");

export default function Page() {
  return <MillPage slug="lots-trace" />;
}
