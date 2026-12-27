import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { freightHref, freightPages, type FreightSlug } from "./registry";
import s from "./experience.module.css";

const namespace = "layout.header.modules.freightForwarding";

export function useCopy(slug: FreightSlug) {
  const t = useTranslations(namespace);
  const guide = t.raw("guide." + slug) as {
    workflow: string; descriptions: string[]; record: string; values: string[]; handoff: string; detail: string;
  };
  return {
    ...guide, steps: t.raw("steps." + slug) as string[],
    title: t("links." + slug), sample: t("sample"),
    headline: t.rich("headlines." + slug, { em: text => <em> {text}</em> }),
    t,
  };
}

export function Breadcrumb({ slug }: { slug: FreightSlug }) {
  const t = useTranslations(namespace);
  return <nav aria-label={t("title")} className={s.crumb}>
    <Link href="/apps">AdonERP</Link> / <Link href={freightHref("freight-jobs")}>{t("title")}</Link> /
    <span aria-current="page">{t("links." + slug)}</span>
  </nav>;
}

export function Modules({ current }: { current: FreightSlug }) {
  const t = useTranslations(namespace);
  return <nav aria-label={t("related")} className={s.modules}>
    <strong>{t("related")}</strong>
    {freightPages.filter(slug => slug !== current).map(slug =>
      <Link key={slug} href={freightHref(slug)}>{t("links." + slug)}</Link>)}
  </nav>;
}

export function NextLink({ to }: { to: FreightSlug }) {
  const t = useTranslations(namespace);
  return <Link className={s.next} href={freightHref(to)}>{t("links." + to)} ↗</Link>;
}
