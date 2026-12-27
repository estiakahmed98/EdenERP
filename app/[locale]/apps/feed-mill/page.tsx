import { redirect } from "@/i18n/navigation";
import { millHref } from "@/components/feed-mill/registry";

export default async function MillIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect({ href: millHref("intake"), locale });
}
