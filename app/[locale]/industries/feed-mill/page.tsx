import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ManufacturingIndustryPage } from "@/components/industries/manufacturing/page";
import { getLocaleAlternates } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("layout.header.modules.industries");

  const feed = await getTranslations("pages.industriesApp.manufacturing.feed");
  return {
    title: t("links.feedMill"),
    description: feed("description"),
    alternates: await getLocaleAlternates("/industries/feed-mill"),
  };
}

export default function ManufacturingIndustryLanding() {
  return <ManufacturingIndustryPage slug="feed-mill" />;
}
