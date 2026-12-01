import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import LiveDemoButton from "@/components/live-demo-button";
import { pharmaPages } from "@/components/pharma/registry";
import { getLocaleAlternates } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";

const groups = ["manufacturing", "quality", "commercial", "administration"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const [t, directory, alternates] = await Promise.all([
    getTranslations("layout.header.menu.industries"),
    getTranslations("pages.industryDirectory.sectors"),
    getLocaleAlternates("/industries/pharma"),
  ]);

  return { title: t("pharmaceutical"), description: directory("pharma"), alternates };
}

export default async function PharmaceuticalPage() {
  const [menu, header, directory, pharma] = await Promise.all([
    getTranslations("layout.header.menu.industries"),
    getTranslations("layout.header.nav"),
    getTranslations("pages.industryDirectory.sectors"),
    getTranslations("pages.pharmaApp"),
  ]);

  return (
    <main>
      <header className="border-b border-border bg-primary/5">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
          <Link className="text-sm font-medium text-primary underline underline-offset-4" href="/industries">
            {header("industries")}
          </Link>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
            {menu("pharmaceutical")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {directory("pharma")}
          </p>
          <div className="mt-7"><LiveDemoButton /></div>
          <nav aria-label={menu("pharma")} className="mt-9 flex flex-wrap gap-3">
            {groups.map((group) => (
              <a className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary" key={group} href={`#${group}`}>
                {pharma(`group.${group}`)}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 sm:py-16">
        {groups.map((group) => (
          <section className="scroll-mt-28" key={group} id={group} aria-labelledby={`${group}-title`}>
            <h2 id={`${group}-title`} className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">
              {pharma(`group.${group}`)}
            </h2>
            <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {pharmaPages.filter((page) => page.group === group).map(({ slug }) => (
                <div className="bg-card p-5" key={slug}>
                  <dt className="font-semibold">{pharma(`pages.${slug}.title`)}</dt>
                  <dd className="mt-2 leading-relaxed text-muted-foreground">{pharma(`pages.${slug}.description`)}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </main>
  );
}
