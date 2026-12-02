import type { ReactNode } from "react";
import { Activity, Boxes, Check, ClipboardCheck, Factory, FlaskConical, Leaf, Package, PawPrint, Route, ShieldCheck, Ship, Snowflake, Truck, Waves, Zap } from "lucide-react";
import { getTranslations } from "next-intl/server";
import LiveDemoButton from "@/components/live-demo-button";
import { Link } from "@/i18n/navigation";
import css from "./industry-story.module.css";

export const storyDesigns = {
  "pharma-overview": { hero: "campus", focus: "atlas", flow: "columns", icon: Factory },
  "core-overview": { hero: "library", focus: "index", flow: "ribbon", icon: FlaskConical },
  "allopathic-pharmaceuticals": { hero: "clinical", focus: "protocol", flow: "timeline", icon: FlaskConical },
  "homeopathic-medicine": { hero: "precision", focus: "sequence", flow: "ledger", icon: Activity },
  "ayurvedic-medicine": { hero: "botanical", focus: "garden", flow: "columns", icon: Leaf },
  "unani-medicine": { hero: "apothecary", focus: "archive", flow: "ribbon", icon: Waves },
  "veterinary-animal-pharma": { hero: "veterinary", focus: "animalcare", flow: "columns", icon: PawPrint },
  "freight-overview": { hero: "network", focus: "atlas", flow: "timeline", icon: Ship },
  "rmg-textiles": { hero: "editorial", focus: "schedule", flow: "ribbon", icon: Package },
  "agro-frozen-food": { hero: "coldchain", focus: "coldchain", flow: "timeline", icon: Snowflake },
  "pharmaceuticals-healthcare": { hero: "assurance", focus: "assurance", flow: "columns", icon: ShieldCheck },
  "leather-footwear": { hero: "atelier", focus: "collection", flow: "ledger", icon: Boxes },
  "infrastructure-heavy-machinery": { hero: "engineering", focus: "specification", flow: "timeline", icon: Truck },
  "electronics-auto-fmcg": { hero: "circuit", focus: "matrix", flow: "ribbon", icon: Zap },
  "ecommerce-cross-border": { hero: "parcel", focus: "journey", flow: "columns", icon: Route },
  "chemicals-dangerous-goods": { hero: "safety", focus: "safety", flow: "ledger", icon: ShieldCheck },
} as const;
export type StoryDesign = keyof typeof storyDesigns;
export type StoryLink = { title: string; description?: string; href: string };
type Props = {
  design: StoryDesign;
  title: string;
  description: string;
  eyebrow: string;
  parent: StoryLink;
  focusTitle: string;
  focus: string[];
  workflowTitle: string;
  workflows: StoryLink[];
  relatedTitle: string;
  related: StoryLink[];
  children?: ReactNode;
  heroVisual?: ReactNode;
};

export default async function IndustryStory(props: Props) {
  const t = await getTranslations("pages.industryDesign");
  const { design, title, description, eyebrow, parent, focusTitle, focus, workflowTitle, workflows, relatedTitle, related, children, heroVisual } = props;
  const layout = storyDesigns[design];
  const Icon = layout.icon;
  const focusReferences: Partial<Record<StoryDesign, string[]>> = {
    "allopathic-pharmaceuticals": ["specifications", "master-formulas", "quarantine-release"],
    "homeopathic-medicine": ["approved-sources", "master-formulas", "packaging-instructions"],
    "ayurvedic-medicine": ["approved-sources", "retained-samples", "batch-records"],
    "unani-medicine": ["approved-sources", "master-formulas", "product-quality-review"],
    "veterinary-animal-pharma": ["registrations", "distribution-genealogy", "complaints"],
    "rmg-textiles": ["sales-contracts", "export-shipments", "bd-export-papers"],
    "infrastructure-heavy-machinery": ["export-shipments", "sales-contracts", "tt-remittances"],
    "agro-frozen-food": ["export-shipments", "bd-export-papers", "sales-contracts"],
    "ecommerce-cross-border": ["export-shipments", "sales-contracts", "bd-export-papers"],
    "leather-footwear": ["sales-contracts", "export-shipments", "export-shipments"],
    "electronics-auto-fmcg": ["sales-contracts", "export-shipments", "tt-remittances"],
    "chemicals-dangerous-goods": ["bd-export-papers", "bd-export-papers", "export-shipments"],
  };
  const supportingRecord = (index: number) => {
    const reference = focusReferences[design]?.[index];
    return workflows.find(item => reference && item.href.endsWith(`/${reference}`)) ?? workflows[index % workflows.length];
  };
  return (
    <main className={css.page} data-industry-design={design} data-hero={layout.hero} data-focus={layout.focus} data-flow={layout.flow}>
      <header className={css.hero}>
        <div className={css.wrap}>
          <nav className={css.breadcrumb} aria-label={t("navigation")}>
            <Link href="/industries">{t("industries")}</Link>{parent.href !== "/industries" && <><span aria-hidden="true">/</span><Link href={parent.href}>{parent.title}</Link></>}
          </nav>
          <div className={css.heroGrid}>
            <div className={css.heroCopy}>
              <p className={css.eyebrow}>{eyebrow}</p>
              <h1>{title}</h1>
              <p className={css.lead}>{description}</p>
              <div className={css.actions}><LiveDemoButton /><a href="#operating-focus">{t("explore")}</a></div>
            </div>
            {heroVisual ?? <div className={css.visual} aria-label={t("overview")}>
              <div className={css.visualTop}><Icon size={25} strokeWidth={1.5} /><span>{t("overview")}</span></div>
              <div className={css.visualBody}>
                <div className={css.emblem}><Icon size={76} strokeWidth={1} aria-hidden="true" /></div>
                <ul className={css.visualNodes}>{focus.slice(0, 3).map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul>
              </div>
              <div className={css.visualBottom}><span>{eyebrow}</span><ClipboardCheck size={19} aria-hidden="true" /></div>
            </div>}
          </div>
        </div>
      </header>

      <section id="operating-focus" className={`${css.wrap} ${css.focusSection}`} aria-labelledby="focus-title">
        <div className={css.sectionHeading}><p className={css.eyebrow}>{t("focusLabel")}</p><h2 id="focus-title">{focusTitle}</h2></div>
        <div className={css.focusLayout}>
          {layout.focus === "specification" ? (
            <dl className={css.specTable}>{focus.map((item, index) => <div key={item}><dt><Truck size={20} aria-hidden="true" />{item}</dt><dd><Link href={supportingRecord(index).href}>{supportingRecord(index).title}</Link></dd></div>)}</dl>
          ) : layout.focus === "journey" || layout.focus === "sequence" || layout.focus === "coldchain" ? (
            <ol className={css.focusPath}>{focus.map((item, index) => <li key={item}><span className={css.pathMarker}><Icon size={22} aria-hidden="true" /></span><h3>{item}</h3><p>{supportingRecord(index)?.description ?? t("connected")}</p></li>)}</ol>
          ) : layout.focus === "archive" || layout.focus === "index" ? (
            <ul className={css.focusIndex}>{focus.map((item, index) => <li key={item}><Icon size={25} aria-hidden="true" /><h3>{item}</h3><span>{supportingRecord(index)?.description ?? t("connected")}</span></li>)}</ul>
          ) : (
            <div className={css.focusCards}>{focus.map((item, index) => <article key={item}><div className={css.focusIcon}>{index === 0 ? <Icon size={28} aria-hidden="true" /> : index === 1 ? <ClipboardCheck size={28} aria-hidden="true" /> : <ShieldCheck size={28} aria-hidden="true" />}</div><h3>{item}</h3><p>{supportingRecord(index)?.description ?? t("connected")}</p></article>)}</div>
          )}
        </div>
      </section>

      <section className={css.workflowSection} aria-labelledby="workflow-title">
        <div className={css.wrap}>
          <div className={css.sectionHeading}><p className={css.eyebrow}>{t("workflow")}</p><h2 id="workflow-title">{workflowTitle}</h2></div>
          <ol className={css.workflow}>{workflows.map((item) => <li key={item.href}><div className={css.workflowMarker}><Check size={17} aria-hidden="true" /></div><div><h3><Link href={item.href}>{item.title}</Link></h3><p>{item.description}</p></div></li>)}</ol>
        </div>
      </section>

      {children}

      <section className={`${css.wrap} ${css.relatedSection}`} aria-labelledby="related-title">
        <div className={css.sectionHeading}><p className={css.eyebrow}>{t("explore")}</p><h2 id="related-title">{relatedTitle}</h2></div>
        <nav aria-label={relatedTitle}><ul className={css.related}>{related.map((item) => <li key={item.href}><Link href={item.href}><span>{item.title}</span>{item.description && <small>{item.description}</small>}</Link></li>)}</ul></nav>
        <div className={css.closing}><div><p className={css.eyebrow}>{eyebrow}</p><h2>{t("nextStep")}</h2></div><LiveDemoButton /></div>
      </section>
    </main>
  );
}
