import { getTranslations } from "next-intl/server";
import { ChartColumn, ChevronRight, FileStack, House, Plane, Settings, Ship, Truck, Warehouse } from "lucide-react";
import { Link } from "@/i18n/navigation";
import LiveDemoButton from "@/components/live-demo-button";
import Scene from "./scene";
import s from "./freight.module.css";
import { freightHref, freightPages, type FreightSlug } from "./registry";
import Checklist from "./checklist";

const icons = {
  "freight-jobs": Ship, masters: FileStack, "freight-reports": ChartColumn,
  "airline-agency": Plane, warehouse: Warehouse, trucking: Truck,
  removals: House, "freight-setup": Settings,
} satisfies Record<FreightSlug, typeof Ship>;

const namespace = "layout.header.modules.freightForwarding";

export async function freightMetadata(slug: FreightSlug) {
  const t = await getTranslations(namespace);
  return { title: t("links." + slug) + " | " + t("title") };
}

export default async function FreightPage({ slug }: { slug: FreightSlug }) {
  const t = await getTranslations(namespace);
  const Icon = icons[slug];
  const title = t("links." + slug);
  return (
    <main className="bn-content mx-auto max-w-7xl px-5 pb-20 sm:px-10">
      <nav aria-label={t("title")} className="flex flex-wrap items-center gap-2 py-7 text-sm text-muted-foreground">
        <Link href="/apps">AdonERP</Link>
        <ChevronRight aria-hidden size={14} className="rtl:rotate-180" />
        <Link href={freightHref("freight-jobs")}>{t("title")}</Link>
        <ChevronRight aria-hidden size={14} className="rtl:rotate-180" />
        <span aria-current="page">{title}</span>
      </nav>
      <section className={s.hero} data-page={slug}>
        <header className={s.copy}>
          <div className={s.kicker}><Icon aria-hidden size={19} />{title}</div>
          <h1>{t.rich("headlines." + slug, { em: chunk => <em>{chunk}</em> })}</h1>
          <div className={s.cta}><LiveDemoButton /></div>
        </header>
        <Checklist key={slug} items={t.raw("steps." + slug)}>
          <Scene slug={slug} />
        </Checklist>
      </section>
      <nav aria-label={t("title") + " · ERP"} className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {freightPages.map((page) => {
          const SymbolIcon = icons[page];
          return (
            <Link key={page} href={freightHref(page)} aria-current={page === slug ? "page" : undefined}
              className="flex items-center gap-3 rounded-lg border border-transparent p-4 text-sm font-medium transition-colors hover:border-primary aria-[current=page]:border-primary aria-[current=page]:bg-primary/10">
              <SymbolIcon aria-hidden size={20} className="shrink-0 text-primary" />
              {t("links." + page)}
            </Link>
          );
        })}
      </nav>
    </main>
  );
}
