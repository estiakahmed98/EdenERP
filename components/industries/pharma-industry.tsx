import IndustryStory from "./industry-story";
import VeterinaryVisual from "./veterinary-visual";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getLocaleAlternates } from "@/i18n/metadata";
import { pharmaIndustries, pharmaIndustryHref, type PharmaIndustry } from "@/lib/pharma-industries";
import { pharmaHref } from "@/components/pharma/registry";
import { siteConfig } from "@/lib/site";

export async function pharmaIndustryMetadata(slug: PharmaIndustry): Promise<Metadata> {
  const [t, alternates] = await Promise.all([
    getTranslations("layout.header.menu.industries"),
    getLocaleAlternates(pharmaIndustryHref(slug)),
  ]);
  return {
    metadataBase: new URL("/", siteConfig.url),
    title: `${t(`medicineSystems.${slug}`)} | ${t("pharmaceutical")}`,
    description: t(`medicineSystemDescriptions.${slug}`),
    alternates,
  };
}

export default async function PharmaIndustryPage({ slug }: { slug: PharmaIndustry }) {
  const [menu, pharma, design] = await Promise.all([
    getTranslations("layout.header.menu.industries"),
    getTranslations("pages.pharmaApp"),
    getTranslations("pages.industryDesign"),
  ]);
  const operations = {
    "allopathic-pharmaceuticals": ["specifications", "master-formulas", "batch-records", "quarantine-release"],
    "homeopathic-medicine": ["approved-sources", "master-formulas", "packaging-instructions", "distribution-genealogy"],
    "ayurvedic-medicine": ["approved-sources", "retained-samples", "batch-records", "complaints"],
    "unani-medicine": ["approved-sources", "master-formulas", "batch-records", "product-quality-review"],
    "veterinary-animal-pharma": ["registrations", "approved-sources", "batch-records", "distribution-genealogy", "complaints"],
  } as const;
  return <IndustryStory design={slug}
    title={menu(`medicineSystems.${slug}`)}
    description={menu(`medicineSystemDescriptions.${slug}`)}
    eyebrow={slug === "veterinary-animal-pharma" ? design("veterinaryEyebrow") : menu("coreMedicineSystems")}
    heroVisual={slug === "veterinary-animal-pharma" ? <VeterinaryVisual title={menu(`medicineSystems.${slug}`)} categories={design.raw("veterinaryAnimals") as string[]} caption={design("veterinaryCaption")} /> : undefined}
    parent={{title:menu("pharmaceutical"),href:"/industries/pharma"}}
    focusTitle={design("focusTitles."+slug)}
    focus={design.raw("focus."+slug) as string[]}
    workflowTitle={pharma("ui.exploreRelated")}
    workflows={operations[slug].map((workflow)=>({title:pharma(`pages.${workflow}.title`),description:pharma(`pages.${workflow}.description`),href:pharmaHref(workflow)}))}
    relatedTitle={menu("coreMedicineSystems")}
    related={pharmaIndustries.filter(system=>system!==slug).map(system=>({title:menu(`medicineSystems.${system}`),description:menu(`medicineSystemDescriptions.${system}`),href:pharmaIndustryHref(system)}))}
  />;
}
