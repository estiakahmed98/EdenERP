import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import LiveDemoButton from "@/components/live-demo-button";
import { getLocaleAlternates } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site";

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
  const [t, nav, trade] = await Promise.all([
    getTranslations("pages.freightForwarding"),
    getTranslations("layout.header.nav"),
    getTranslations("layout.header.modules.tradeFinance.links"),
  ]);

  return (
    <main data-freight-forwarding>
      <header className="border-b border-border bg-primary/5">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
          <Link className="text-sm font-medium text-primary underline underline-offset-4" href="/industries">
            {nav("industries")}
          </Link>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{t("title")}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t("description")}</p>
          <div className="mt-7"><LiveDemoButton /></div>
          <nav aria-label={t("title")} className="mt-9 flex flex-wrap gap-3">
            {groups.map(({ id, key }) => (
              <a className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" key={id} href={`#${id}`}>
                {t(`groups.${key}`)}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 sm:py-16">
        {groups.map(({ id, key, pages }) => (
          <section className="scroll-mt-28" key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">{t(`groups.${key}`)}</h2>
            <dl className={`grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 ${pages.length === 3 ? "lg:grid-cols-3" : ""}`}>
              {pages.map((page) => (
                <div className="bg-card p-5" key={page.slug}>
                  <dt className="font-semibold">
                    <Link className="text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" href={`/apps/trade-finance/${page.slug}`}>
                      {trade(page.key)}
                    </Link>
                  </dt>
                  <dd className="mt-2 leading-relaxed text-muted-foreground">{t(`features.${page.key}`)}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </main>
  );
}
