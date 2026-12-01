import { redirect } from "@/i18n/navigation";
import { pharmaHref } from "@/components/pharma/registry";

export default async function PharmaIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect({ href: pharmaHref("sites-lines"), locale });
}
