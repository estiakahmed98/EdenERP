import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import IndustryStory from "@/components/industries/industry-story";
import { getLocaleAlternates } from "@/i18n/metadata";
import { pharmaIndustries, pharmaIndustryHref } from "@/lib/pharma-industries";
import { pharmaHref } from "@/components/pharma/registry";
import { siteConfig } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [t, d, alternates] = await Promise.all([getTranslations("layout.header.menu.industries"),getTranslations("pages.industryDesign"),getLocaleAlternates("/industries/pharma/core-medicine-systems")]);
  return {metadataBase:new URL("/",siteConfig.url),title:t("coreMedicineSystems"),description:d("coreDescription"),alternates};
}

export default async function CoreMedicineSystemsPage() {
  const [menu, pharma, d] = await Promise.all([getTranslations("layout.header.menu.industries"),getTranslations("pages.pharmaApp"),getTranslations("pages.industryDesign")]);
  const operations=["approved-sources","master-formulas","batch-records","signatures-audit-trail"] as const;
  return <IndustryStory design="core-overview" title={menu("coreMedicineSystems")} description={d("coreDescription")} eyebrow={menu("pharmaceutical")}
    parent={{title:menu("pharmaceutical"),href:"/industries/pharma"}}
    focusTitle={d("pharmaFocus")} focus={d.raw("overviewCore") as string[]}
    workflowTitle={d("workflow")}
    workflows={operations.map(slug=>({title:pharma(`pages.${slug}.title`),description:pharma(`pages.${slug}.description`),href:pharmaHref(slug)}))}
    relatedTitle={menu("coreMedicineSystems")}
    related={pharmaIndustries.map(slug=>({title:menu(`medicineSystems.${slug}`),description:menu(`medicineSystemDescriptions.${slug}`),href:pharmaIndustryHref(slug)}))}
  />;
}
