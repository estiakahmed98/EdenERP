import { getTranslations } from "next-intl/server";
import {
  Boxes,
  ChevronRight,
  FlaskConical,
  PackageSearch,
  Settings,
  Store,
  Truck,
  Wheat,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import LiveDemoButton from "@/components/live-demo-button";
import Scene from "./scene";
import Calculator from "./calculator";
import g from "./guide.module.css";
import s from "../freight/freight.module.css";
import styles from "./mill.module.css";
import { millHref, millPages, type MillSlug } from "./registry";
import Checklist from "../freight/checklist";

const icons = {
  intake: Truck,
  "lots-trace": PackageSearch,
  "ingredients-prices": Wheat,
  "feeds-formulas": FlaskConical,
  batches: Boxes,
  dealers: Store,
  "feed-setup": Settings,
} satisfies Record<MillSlug, typeof Truck>;

const namespace = "layout.header.modules.feedMill";

export async function millMetadata(slug: MillSlug) {
  const t = await getTranslations(namespace);
  return { title: t("links." + slug) + " | " + t("title") };
}

export default async function MillPage({ slug }: { slug: MillSlug }) {
  const t = await getTranslations(namespace);
  const Icon = icons[slug];
  const title = t("links." + slug);
  const guide = t.raw("guide." + slug);
  const [workflow, example, questions, modules] = t.raw("guide.labels");
  const steps: string[] = t.raw("steps." + slug);
  return (
    <main className="bn-content mx-auto max-w-7xl px-5 pb-20 sm:px-10">
      <nav
        aria-label={t("title")}
        className="flex flex-wrap items-center gap-2 py-7 text-sm text-muted-foreground"
      >
        <Link href="/apps">AdonERP</Link>
        <ChevronRight aria-hidden size={14} className="rtl:rotate-180" />
        <Link href={millHref("intake")}>{t("title")}</Link>
        <ChevronRight aria-hidden size={14} className="rtl:rotate-180" />
        <span aria-current="page">{title}</span>
      </nav>
      <section className={`${s.hero} ${styles.mill}`} data-page={slug}>
        <header className={s.copy}>
          <div className={s.kicker}>
            <Icon aria-hidden size={19} />
            {title}
          </div>
          <h1>{t("headlines." + slug)}</h1>
          <div className={s.cta}>
            <LiveDemoButton />
          </div>
        </header>
        <Checklist module="feedMill" key={slug} items={steps}>
          <Scene slug={slug} />
        </Checklist>
      </section>
      <div className={g.guide} data-module={slug}>
        <section>
          <small>
            <Icon size={18} />
            {workflow}
          </small>
          <h2>{guide.title}</h2>
          <ol>
            {steps.map((step, i) => (
              <li key={step}>
                <h3>{step}</h3>
                <p>{guide.steps[i]}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className={g.example}>
          <div>
            <small>{example}</small>
            <h2>{guide.calc}</h2>
            <p>{guide.hint}</p>
          </div>
          <Calculator
            key={slug}
            slug={slug}
            input={guide.input}
            result={guide.result}
          />
        </section>
        <section className={g.questions}>
          <h2>{questions}</h2>
          <div>
            {guide.faq.map(([q, a]: string[]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section>
          <h2>{modules}</h2>
          <nav
            aria-label={modules}
            className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-7"
          >
            {millPages.map((page) => {
              const SymbolIcon = icons[page];
              return (
                <Link
                  key={page}
                  href={millHref(page)}
                  aria-current={page === slug ? "page" : undefined}
                  className="flex lg:flex-col lg:text-center items-center gap-3 rounded-lg border border-transparent p-4 text-sm font-medium transition-colors hover:border-primary aria-[current=page]:border-primary aria-[current=page]:bg-primary/10"
                >
                  <SymbolIcon
                    aria-hidden
                    size={20}
                    className="shrink-0 text-primary"
                  />
                  {t("links." + page)}
                </Link>
              );
            })}
          </nav>
        </section>
      </div>
    </main>
  );
}
