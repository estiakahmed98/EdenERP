import IndustryStory from "./industry-story";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getLocaleAlternates } from "@/i18n/metadata";
import { siteConfig } from "@/lib/site";
import { freightForwardingHref, freightForwardingSectors, type FreightForwardingSector } from "@/lib/freight-forwarding";

const workflows = [
  { slug: "sales-contracts", key: "salesContracts" },
  { slug: "letters-of-credit", key: "lettersOfCredit" },
  { slug: "tt-remittances", key: "ttRemittances" },
  { slug: "export-shipments", key: "exportShipments" },
  { slug: "bd-export-papers", key: "bdExportPapers" },
] as const;

export async function freightSectorMetadata(slug: FreightForwardingSector): Promise<Metadata> {
  const [t, alternates] = await Promise.all([
    getTranslations("pages.freightForwarding"),
    getLocaleAlternates(freightForwardingHref(slug)),
  ]);
  return {
    metadataBase: new URL("/", siteConfig.url),
    title: `${t(`sectors.${slug}.title`)} | ${t("title")}`,
    description: t(`sectors.${slug}.description`),
    alternates,
  };
}

export default async function FreightForwardingSectorPage({ slug }: { slug: FreightForwardingSector }) {
  const [t, trade, design] = await Promise.all([
    getTranslations("pages.freightForwarding"),
    getTranslations("layout.header.modules.tradeFinance.links"),
    getTranslations("pages.industryDesign"),
  ]);
  const order = {
    "rmg-textiles": [0,1,3,4,2],
    "agro-frozen-food": [3,4,0,1,2],
    "pharmaceuticals-healthcare": [4,3,1,0,2],
    "leather-footwear": [0,3,4,1,2],
    "infrastructure-heavy-machinery": [0,1,3,2,4],
    "electronics-auto-fmcg": [3,0,2,4,1],
    "ecommerce-cross-border": [0,3,2,4,1],
    "chemicals-dangerous-goods": [4,0,3,1,2],
  } as const;
  return <IndustryStory design={slug}
    title={t(`sectors.${slug}.title`)}
    description={t(`sectors.${slug}.description`)}
    eyebrow={t("title")}
    parent={{title:t("title"),href:"/industries/freight-forwarding"}}
    focusTitle={design("focusTitles."+slug)}
    focus={design.raw("focus."+slug) as string[]}
    workflowTitle={t("workflowsTitle")}
    workflows={order[slug].map(i=>{const item=workflows[i];return {title:trade(item.key),description:t(`features.${item.key}`),href:`/apps/trade-finance/${item.slug}`};})}
    relatedTitle={t("sectorsTitle")}
    related={freightForwardingSectors.filter(sector=>sector!==slug).map(sector=>({title:t(`sectors.${sector}.title`),description:t(`sectors.${sector}.description`),href:freightForwardingHref(sector)}))}
  />;
}
