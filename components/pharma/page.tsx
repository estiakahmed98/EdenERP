import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { getLocaleAlternates } from "@/i18n/metadata";
import PharmaExperience from "./experience";
import LoadingWorkspace from "./loading";
import { pharmaHref, type PharmaSlug } from "./registry";
export async function pharmaMetadata(slug: PharmaSlug): Promise<Metadata> {
  const t = await getTranslations("pages.pharmaApp");
  return {
    title: `${t(`pages.${slug}.title`)} | AdonERP Pharma`,
    description: t(`pages.${slug}.description`),
    alternates: await getLocaleAlternates(pharmaHref(slug)),
  };
}
export function PharmaPage({ slug }: { slug: PharmaSlug }) {
  return (
    <Suspense fallback={<LoadingWorkspace />}>
      <PharmaExperience slug={slug} />
    </Suspense>
  );
}
