import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getLocaleAlternates } from "@/i18n/metadata";
import LiveDemoButton from "@/components/live-demo-button";
import DemoPreview from "@/components/manufacturing/demo-preview";
import { steelWeight } from "./calculations";
import {
  kg,
  pages,
  millRecords,
  steelExample,
  type IndustrySlug,
} from "./data";
import IndustryHero from "./heroes";
import IndustryWorkspace, { ProcessStory } from "./workspaces";
import { useKilograms, Badge, Metric, css } from "./ui";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
export async function manufacturingIndustryMetadata(slug: IndustrySlug): Promise<Metadata> {
  const t = await getTranslations("pages.industriesApp");
  return {
    title: `${pages(t)[slug].title} | Manufacturing Industries`,
    description: pages(t)[slug].description,
    alternates: await getLocaleAlternates(`/industries/${slug}`),
  };
}
function ProductCanvas({ slug }: { slug: IndustrySlug }) {
  const t = useTranslations("pages.industriesApp");
  const steel = steelWeight(
    steelExample.gross,
    steelExample.tare,
    steelExample.orders.map((row) => row.weight),
  );
  const formatKg = useKilograms();
  const weightLabel = slug === "feed-mill" ? formatKg : kg;
  const mill = millRecords(t, slug);
  return (
    <div className={css.productCanvas}>
      <header>
        <b>
          {t("manufacturing.page.eden")}<span>{t("manufacturing.page.erp")}</span>
        </b>
        <span>/ {pages(t)[slug].title}{" "}{slug === "feed-mill" ? `/ ${t("manufacturing.feed.summary")}` : t("manufacturing.page.illustrativeQuantityCanvas")}</span>
        <Badge>{t("manufacturing.page.exampleRecordsNotLiveErpData")}</Badge>
      </header>
      <div className={css.canvasBody}>
        <div className={css.canvasHeading}>
          <h3>
            {slug === "steel"
              ? t("manufacturing.page.materialWeightAndOrderContext")
              : slug === "feed-mill" ? t("manufacturing.feed.packing") : t("manufacturing.page.inputLotAndRecordedOutputContext")}
          </h3>
          <span>
            {slug === "steel" ? steelExample.reference : mill.reference}
          </span>
        </div>
        <dl className={css.canvasMetrics}>
          {slug === "steel" ? (
            <>
              <Metric label={t("manufacturing.page.exampleNetWeight")} value={kg(steel.net)} />
              <Metric
                label={t("manufacturing.page.exampleAllocatedWeight")}
                value={kg(steel.allocated)}
              />
              <Metric
                label={t("manufacturing.page.exampleUnallocatedWeight")}
                value={kg(steel.remaining)}
              />
            </>
          ) : (
            <>
              <Metric
                label={slug === "feed-mill" ? t("manufacturing.feed.batch") : t("manufacturing.page.examplePaddyInput")}
                value={weightLabel(mill.input)}
              />
              <Metric
                label={slug === "feed-mill" ? t("manufacturing.feed.total") : t("manufacturing.page.exampleRecordedOutputs")}
                value={weightLabel(mill.recorded)}
              />
              <Metric
                label={slug === "feed-mill" ? t("manufacturing.feed.difference") : t("manufacturing.page.exampleUnassignedWeight")}
                value={weightLabel(mill.unassigned)}
              />
            </>
          )}
        </dl>
        <div
          className={css.tableScroll}
          role="region"
          tabIndex={0}
          aria-label={slug === "feed-mill" ? t("manufacturing.feed.table") : `${pages(t)[slug].title} example table, scroll horizontally`}
        >
          <table>
            <caption className={css.srOnly}>
              {pages(t)[slug].title}{" "}{t("manufacturing.page.illustrativeRecordsNoErpTransactions")}
            </caption>
            <thead>
              <tr>
                {(slug === "steel"
                  ? [
                      t("manufacturing.page.exampleOrder"),
                      t("manufacturing.page.materialReference"),
                      t("manufacturing.page.allocatedWeight"),
                      t("manufacturing.page.recordContext"),
                    ]
                  : [
                      slug === "feed-mill" ? t("manufacturing.feed.type") : t("manufacturing.page.exampleOutput"),
                      slug === "feed-mill" ? t("manufacturing.feed.mix.firstLabel") : t("manufacturing.page.inputLot"),
                      t("manufacturing.page.recordedWeight"),
                      t("manufacturing.page.recordContext"),
                    ]
                ).map((label) => (
                  <th key={label} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {slug === "steel"
                ? steelExample.orders.map((row) => (
                    <tr key={row.reference}>
                      <td>{row.reference}</td>
                      <td>{steelExample.reference}</td>
                      <td>{kg(row.weight)}</td>
                      <td>{t("manufacturing.page.localIllustrationNotReserved")}</td>
                    </tr>
                  ))
                : mill.rows.map(([label, weight]) => (
                    <tr key={label}>
                      <td>{label}</td>
                      <td>{mill.reference}</td>
                      <td>{weightLabel(weight)}</td>
                      <td>{t("manufacturing.page.localIllustrationNotPosted")}</td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
        <p className={css.canvasNote}>
          {slug === "feed-mill" ? t("manufacturing.feed.snapshot") : t("manufacturing.page.staticConceptCanvasBasedOnThe")}
        </p>
      </div>
    </div>
  );
}
export function ManufacturingIndustryPage({ slug }: { slug: IndustrySlug }) {
  const t = useTranslations("pages.industriesApp");
  const locale = useLocale();
  const p = pages(t)[slug];
  const other = slug !== "agro-rice" ? "agro-rice" : "steel";
  return (
    <main
      className={css.industry}
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-production-industry={slug}
    >
      <div className={css.wrap}>
        <nav className={css.breadcrumb} aria-label={t("manufacturing.page.breadcrumb")}>
          <Link href="/">{" "}{t("manufacturing.page.adonErp")}</Link>
          <ChevronRight size={11} aria-hidden="true" />
          <Link href="/industries">{t("manufacturing.page.industries")}</Link>
          <ChevronRight size={11} aria-hidden="true" />
          <span>{t("manufacturing.page.manufacturing")}</span>
          <ChevronRight size={11} aria-hidden="true" />
          <span aria-current="page">{p.title}</span>
        </nav>
      </div>
      <IndustryHero slug={slug} />
      <ProcessStory slug={slug} />
      <IndustryWorkspace slug={slug} />
      <section className={css.modulesSection}>
        <div className={css.wrap}>
          <div className={css.sectionHeading}>
            <div>
              <p className={css.eyebrow}>{t("manufacturing.page.bringTheSupportingWorkIntoView")}</p>
              <h2>{t("manufacturing.page.exploreTheRelevantProductPreviews")}</h2>
              <p>
                {t("manufacturing.page.startWithTheExistingErpPresentations")}
              </p>
            </div>
          </div>
          <div className={css.moduleGrid}>
            {p.tools.map((tool, i) => (
              <Link key={tool.href} href={tool.href}>
                <span>0{i + 1}{" "}{slug === "feed-mill" ? `/ ${t("manufacturing.feed.preview")}` : t("manufacturing.page.productPresentation")}</span>
                <h3>
                  {tool.title}
                  <ArrowRight size={17} aria-hidden="true" />
                </h3>
                <p>{tool.body}</p>
                <small>{t("manufacturing.page.exploreThePreview")}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={css.previewSection}>
        <div className={css.wrap}>
          <div className={css.sectionHeading}>
            <div>
              <p className={css.eyebrow}>{t("manufacturing.page.seeTheQuantityAndTheContext")}</p>
              <h2>{t("manufacturing.page.aCloserLookAtTheWorkspace")}</h2>
              <p>
                {slug === "feed-mill" ? t("manufacturing.feed.breakdown") : t("manufacturing.page.illustrativeRecordsWithTheFullWorkflow")}
              </p>
            </div>
            <Badge />
          </div>
          <DemoPreview
            title={slug === "feed-mill" ? t("manufacturing.feed.workflow") : `${p.title} workflow`}
            invitation={slug === "feed-mill" ? {
              regionLabel: t("manufacturing.feed.workflow"),
              eyebrow: p.title,
              heading: t("manufacturing.feed.workflow"),
            } : undefined}
            description={slug === "feed-mill" ? t("manufacturing.feed.consult") : t("manufacturing.page.exploreYourIntakeProductionAndInventory")}
          >
            <ProductCanvas slug={slug} />
          </DemoPreview>
        </div>
      </section>
      <section className={css.faqSection}>
        <div className={css.wrap}>
          <div>
            <p className={css.eyebrow}>{t("manufacturing.page.aFewUsefulDetails")}</p>
            <h2>{t("manufacturing.page.understandTheExample")}</h2>
            <Link href={`/industries/${other}`} className={css.otherIndustry}>
              {t("manufacturing.page.explore")}{" "}{pages(t)[other].title}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className={css.faqList}>
            {p.faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus size={17} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className={css.closing}>
        <div className={css.wrap}>
          <div>
            <p className={css.eyebrow}>{t("manufacturing.page.yourOperationYourProcess")}</p>
            <h2>{slug === "feed-mill" ? t("manufacturing.feed.workflow") : t("manufacturing.page.bringYourProductionStoryToThe")}</h2>
            <p>
              {t("manufacturing.page.discussYourMaterialWeightQualityAnd")}
            </p>
          </div>
          <LiveDemoButton />
        </div>
      </section>
    </main>
  );
}
