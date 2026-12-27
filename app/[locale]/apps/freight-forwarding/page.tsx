import { redirect } from "@/i18n/navigation";
import { freightHref } from "@/components/freight/registry";

export default async function FreightIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect({ href: freightHref("freight-jobs"), locale });
}
