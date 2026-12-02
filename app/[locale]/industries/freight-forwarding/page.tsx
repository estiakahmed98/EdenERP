import IndustryStory from "@/components/industries/industry-story";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getLocaleAlternates } from "@/i18n/metadata";
import { siteConfig } from "@/lib/site";
import { freightForwardingHref, freightForwardingSectors } from "@/lib/freight-forwarding";

const groups = [
  { id: "trade-finance", key: "finance", pages: [
    { slug: "sales-contracts", key: "salesContracts" },
    { slug: "letters-of-credit", key: "lettersOfCredit" },
    { slug: "tt-remittances", key: "ttRemittances" },
  ] },
  { id: "shipments-documents", key: "shipping", pages: [
    { slug: "export-shipments", key: "exportShipments" },
    { slug: "bd-export-papers", key: "bdExportPapers" },
  ] },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const [t, alternates] = await Promise.all([
    getTranslations("pages.freightForwarding"),
    getLocaleAlternates("/industries/freight-forwarding"),
  ]);
  return {
    metadataBase: new URL("/", siteConfig.url),
    title: t("title"),
    description: t("description"),
    alternates,
  };
}

export default async function FreightForwardingPage() {
  const [t, trade, design] = await Promise.all([
    getTranslations("pages.freightForwarding"),
    getTranslations("layout.header.modules.tradeFinance.links"),
    getTranslations("pages.industryDesign"),
  ]);
  return <IndustryStory design="freight-overview" title={t("title")} description={t("description")} eyebrow={design("globalOperations")}
    parent={{title:design("industries"),href:"/industries"}}
    focusTitle={design("freightFocus")} focus={design.raw("overviewFreight") as string[]}
    workflowTitle={t("workflowsTitle")}
    workflows={groups.flatMap(group=>group.pages.map(page=>({title:trade(page.key),description:t(`features.${page.key}`),href:`/apps/trade-finance/${page.slug}`})))}
    relatedTitle={t("sectorsTitle")}
    related={freightForwardingSectors.map(slug=>({title:t(`sectors.${slug}.title`),description:t(`sectors.${slug}.description`),href:freightForwardingHref(slug)}))}
  />;
}
