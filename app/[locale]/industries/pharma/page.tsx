import IndustryStory from "@/components/industries/industry-story";
import css from "@/components/industries/industry-story.module.css";
import { pharmaHref } from "@/components/pharma/registry";
﻿import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pharmaPages } from "@/components/pharma/registry";
import { getLocaleAlternates } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import { pharmaIndustries, pharmaIndustryHref } from "@/lib/pharma-industries";
import { siteConfig } from "@/lib/site";

const groups = ["manufacturing", "quality", "commercial", "administration"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const [t, directory, alternates] = await Promise.all([
    getTranslations("layout.header.menu.industries"),
    getTranslations("pages.industryDirectory.sectors"),
    getLocaleAlternates("/industries/pharma"),
  ]);

  return { metadataBase: new URL("/", siteConfig.url), title: t("pharmaceutical"), description: directory("pharma"), alternates };
}

export default async function PharmaceuticalPage() {
  const [menu, directory, pharma, design] = await Promise.all([
    getTranslations("layout.header.menu.industries"),
    getTranslations("pages.industryDirectory.sectors"),
    getTranslations("pages.pharmaApp"),
    getTranslations("pages.industryDesign"),
  ]);
  const operations = ["sites-lines","approved-sources","batch-records","quarantine-release"] as const;
  return <IndustryStory design="pharma-overview" title={menu("pharmaceutical")} description={directory("pharma")} eyebrow={menu("pharma")}
    parent={{title:design("industries"),href:"/industries"}}
    focusTitle={design("pharmaFocus")} focus={design.raw("overviewPharma") as string[]}
    workflowTitle={design("workflow")}
    workflows={operations.map(slug=>({title:pharma(`pages.${slug}.title`),description:pharma(`pages.${slug}.description`),href:pharmaHref(slug)}))}
    relatedTitle={menu("coreMedicineSystems")}
    related={[{title:menu("coreMedicineSystems"),href:"/industries/pharma/core-medicine-systems"},...pharmaIndustries.map(slug=>({title:menu(`medicineSystems.${slug}`),description:menu(`medicineSystemDescriptions.${slug}`),href:pharmaIndustryHref(slug)}))]}
  >
    <div className={css.wrap}>
      {groups.map(group=><section className={css.focusSection} key={group} aria-labelledby={`catalog-${group}`}>
        <div className={css.sectionHeading}><p className={css.eyebrow}>{menu("pharma")}</p><h2 id={`catalog-${group}`}>{pharma(`group.${group}`)}</h2></div>
        <div className={css.related}>{pharmaPages.filter(page=>page.group===group).map(({slug})=><Link key={slug} href={pharmaHref(slug)}><span>{pharma(`pages.${slug}.title`)}</span><small>{pharma(`pages.${slug}.description`)}</small></Link>)}</div>
      </section>)}
    </div>
  </IndustryStory>;
}
