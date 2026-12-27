import { getTranslations } from "next-intl/server";
import {
  ArrowRight, ArrowUpRight, Barcode, Boxes, CalendarDays, CalendarCheck,
  ChartColumn, ChevronRight, ClipboardCheck, Coins, Contact, Container,
  FileCheck2, FileStack, FileText, Hash, House, MapPin, PackageCheck,
  PackageOpen, Plane, PlaneTakeoff, Route, Settings, Ship, Tags, TrendingUp,
  Truck, UserRound, Wallet, Warehouse,
} from "lucide-react";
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

const stageIcons = {
  "freight-jobs": [CalendarCheck, FileText, FileCheck2],
  masters: [Contact, Ship, MapPin],
  "freight-reports": [Container, Wallet, TrendingUp],
  "airline-agency": [PlaneTakeoff, Boxes, Barcode],
  warehouse: [PackageOpen, Warehouse, PackageCheck],
  trucking: [Truck, UserRound, Route],
  removals: [ClipboardCheck, Boxes, CalendarDays],
  "freight-setup": [Hash, Coins, Tags],
} satisfies Record<FreightSlug, typeof Ship[]>;

const namespace = "layout.header.modules.freightForwarding";

const handoffs = {
  "freight-jobs": "freight-reports", masters: "freight-jobs", "freight-reports": "freight-jobs",
  "airline-agency": "warehouse", warehouse: "trucking", trucking: "warehouse",
  removals: "trucking", "freight-setup": "freight-jobs",
} satisfies Record<FreightSlug, FreightSlug>;

export async function freightMetadata(slug: FreightSlug) {
  const t = await getTranslations(namespace);
  return { title: t("links." + slug) + " | " + t("title") };
}

export default async function FreightPage({ slug }: { slug: FreightSlug }) {
  const t = await getTranslations(namespace);
  const Icon = icons[slug];
  const title = t("links." + slug);
  const steps: string[] = t.raw("steps." + slug);
  const guide = t.raw("guide." + slug) as {
    workflow: string; descriptions: string[]; record: string; values: string[]; handoff: string; detail: string;
  };
  const next = handoffs[slug];
  const NextIcon = icons[next];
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
        <Checklist key={slug} items={steps}>
          <Scene slug={slug} />
        </Checklist>
      </section>
      <div className={s.guide} data-module={slug}>
        <section>
          <h2>{guide.workflow}</h2>
          <div className={s.board}>
            <header className={s.label}>
              <Icon size={21} aria-hidden />
              <span>{t("sample")}</span>
              <strong>{guide.record}</strong>
            </header>
            <ol className={s.stages}>
              {steps.map((step, index) => {
                const StageIcon = stageIcons[slug][index];
                return (
                  <li key={step}>
                    <span className={s.marker}><StageIcon size={24} aria-hidden /></span>
                    <h3>{step}</h3>
                    <strong>{guide.values[index]}</strong>
                    <p>{guide.descriptions[index]}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
        <section className={s.handoff}>
          <div><h2>{guide.handoff}</h2><p>{guide.detail}</p></div>
          <Link href={freightHref(next)}>
            <NextIcon size={20} aria-hidden />{t("links." + next)}
            <ArrowRight size={18} aria-hidden className="rtl:rotate-180" />
          </Link>
        </section>
        <section className={s.related}>
          <h2>{t("related")}</h2>
          <nav aria-label={t("related")}>
            {freightPages.filter(page => page !== slug).map(page => {
              const SymbolIcon = icons[page];
              return (
                <Link key={page} href={freightHref(page)}>
                  <SymbolIcon aria-hidden size={21} />
                  {t("links." + page)}
                  <ArrowUpRight aria-hidden size={17} className="rtl:-scale-x-100" />
                </Link>
              );
            })}
          </nav>
        </section>
      </div>
    </main>
  );
}
