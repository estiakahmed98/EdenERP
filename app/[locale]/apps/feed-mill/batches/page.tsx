import MillPage, { millMetadata } from "@/components/feed-mill/page";

export const generateMetadata = () => millMetadata("batches");

export default function Page() {
  return <MillPage slug="batches" />;
}
