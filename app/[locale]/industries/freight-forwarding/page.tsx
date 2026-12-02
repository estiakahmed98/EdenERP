import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getLocaleAlternates } from "@/i18n/metadata";
import { siteConfig } from "@/lib/site";
import { freightForwardingHref, freightForwardingSectors } from "@/lib/freight-forwarding";

import Image from "next/image";
import { ArrowUpRight, Boxes, ClipboardList, Container, FileCheck2, FlaskConical, Leaf, Package, Pill, Shirt, Ship, Truck, Wallet, Zap } from "lucide-react";
import LiveDemoButton from "@/components/live-demo-button";
import { Link } from "@/i18n/navigation";
import styles from "./freight-forwarding.module.css";

const stages = [
  { key: "plan", icon: ClipboardList },
  { key: "document", icon: FileCheck2 },
  { key: "ship", icon: Container },
  { key: "reconcile", icon: Wallet },
] as const;

const sectorIcons = [Shirt, Leaf, Pill, Package, Truck, Zap, Boxes, FlaskConical] as const;

const groups = [
  { id: "trade-finance", key: "finance", pages: [
    { slug: "sales-contracts", key: "salesContracts" },
    { slug: "letters-of-credit", key: "lettersOfCredit" },
    { slug: "tt-remittances", key: "ttRemittances" },
  ] },
  { id: "shipments-documents", key: "shipping", pages: [
    { slug: "export-shipments", key: "exportShipments" },
    { slug: "bd-export-papers", key: "bdExportPapers" },
  ] },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const [t, alternates] = await Promise.all([
    getTranslations("pages.freightForwarding"),
    getLocaleAlternates("/industries/freight-forwarding"),
  ]);
  return {
    metadataBase: new URL("/", siteConfig.url),
    title: t("title"),
    description: t("description"),
    alternates,
  };
}

export default async function FreightForwardingPage() {
  const [t, trade, design, menu] = await Promise.all([
    getTranslations("pages.freightForwarding"),
    getTranslations("layout.header.modules.tradeFinance.links"),
    getTranslations("pages.industryDesign"),
    getTranslations("layout.header.menu.industries"),
  ]);
  return (
    <main className={styles.page} data-industry-design="freight-overview" data-hero="dispatch" data-focus="shipment" data-flow="logistics">
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <nav className={styles.breadcrumb} aria-label={design("navigation")}>
            <Link href="/industries">{design("industries")}</Link>
            <span aria-hidden="true">/</span>
            <span>{menu("logisticsManagement")}</span>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.kicker}><Ship size={18} aria-hidden="true" />{menu("logisticsManagement")}</p>
              <h1>{t("title")}</h1>
              <p className={styles.lead}>{t("logistics.intro")}</p>
              <div className={styles.actions}><LiveDemoButton /><a href="#shipment-workflow">{design("explore")}</a></div>
            </div>
            <div className={styles.dispatch}>
              <Image src="/Assets/apps/Export Manager.jpg" alt="" fill sizes="(max-width: 800px) 100vw, 540px" />
              <ul className={styles.dispatchSteps}>
                {stages.map(({ key, icon: Icon }) => (
                  <li key={key}><Icon size={20} aria-hidden="true" />{t(`logistics.${key}.title`)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>
      <section className={`${styles.wrap} ${styles.section}`} id="shipment-workflow" aria-labelledby="shipment-title">
        <h2 id="shipment-title">{t("logistics.title")}</h2>
        <ol className={styles.stages}>
          {stages.map(({ key, icon: Icon }) => (
            <li key={key}><Icon size={26} aria-hidden="true" /><h3>{t(`logistics.${key}.title`)}</h3><p>{t(`logistics.${key}.detail`)}</p></li>
          ))}
        </ol>
      </section>
      <section className={styles.finance} aria-labelledby="finance-title">
        <div className={`${styles.wrap} ${styles.section}`}>
          <h2 id="finance-title">{t("workflowsTitle")}</h2>
          <div className={styles.workspaces}>
            {groups.map(({ key, pages }) => (
              <div className={styles.workspace} key={key}>
                <h3>{t(`groups.${key}`)}</h3>
                <ul>
                  {pages.map(page => (
                    <li key={page.slug}>
                      <Link href={`/apps/trade-finance/${page.slug}`}>
                        <FileCheck2 size={20} aria-hidden="true" /><span><strong>{trade(page.key)}</strong><small>{t(`features.${page.key}`)}</small></span><ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="freight-sectors-title">
        <h2 id="freight-sectors-title">{t("sectorsTitle")}</h2>
        <ul className={styles.sectors}>
          {freightForwardingSectors.map((slug, index) => {
            const Icon = sectorIcons[index];
            return <li key={slug}><Link href={freightForwardingHref(slug)}><Icon size={24} aria-hidden="true" /><h3>{t(`sectors.${slug}.title`)}</h3><p>{t(`sectors.${slug}.description`)}</p></Link></li>;
          })}
        </ul>
        <div className={styles.closing}><h2>{design("nextStep")}</h2><LiveDemoButton /></div>
      </section>
    </main>
  );
}
