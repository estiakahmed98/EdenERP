"use client";
import { useState } from "react";
import {
  Beaker,
  ChevronRight,
  Info,
  Printer,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";
import {
  Dialog,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import LiveDemoButton from "@/components/live-demo-button";
import { Link } from "@/i18n/navigation";
import {
  pharmaPages,
  pharmaPage,
  pharmaHref,
  type PharmaSlug,
} from "./registry";
import { usePharma, Button, PharmaDialogContent, css } from "./ui";
import Workspace from "./workspaces";
import PharmaHero from "./heroes";
export default function PharmaExperience({ slug }: { slug: PharmaSlug }) {
  const { t, locale, state, role, setRole, notice, reset, number } =
    usePharma();
  const [confirm, setConfirm] = useState(false);
  const page = pharmaPage(slug);
  const next =
    pharmaPages[
      (pharmaPages.findIndex((p) => p.slug === slug) + 1) % pharmaPages.length
    ];
  return (
    <main
      className={`bn-content ${css.pharma}`}
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-pharma-page={slug}
    >
      <div className={css.wrap}>
        <nav className={css.breadcrumb} aria-label={t("ui.navigation")}>
          <Link href="/apps">AdonERP</Link>
          <ChevronRight size={12} aria-hidden="true" />
          <Link href={pharmaHref("sites-lines")}>{t("ui.pharma")}</Link>
          <ChevronRight size={12} aria-hidden="true" />
          <span aria-current="page">{t(`pages.${slug}.title`)}</span>
        </nav>
        <PharmaHero slug={slug} />
        <div
          id="pharma-workspace"
          tabIndex={-1}
          className={css.header}
          role="group"
          aria-label={t("ui.records")}
        >
          <div>
            <p className={css.eyebrow}>
              <Beaker size={14} aria-hidden="true" />
              {t(`group.${page.group}`)}
            </p>
            <h2 className={css.workspaceTitle}>{t(`pages.${slug}.title`)}</h2>
          </div>
          <div className={css.headerControls}>
            <label className={css.field}>
              <span>{t("ui.demoRole")}</span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as typeof role)}
              >
                {["operator", "reviewer", "observer"].map((r) => (
                  <option key={r} value={r}>
                    {t(`role.${r}`)}
                  </option>
                ))}
              </select>
            </label>
            <Button onClick={() => window.print()}>
              <Printer size={14} aria-hidden="true" />
              {t("ui.print")}
            </Button>
            <Button onClick={() => setConfirm(true)}>
              <RotateCcw size={14} aria-hidden="true" />
              {t("ui.reset")}
            </Button>
          </div>
        </div>
        <details className={css.preview}>
          <summary>
            <Info size={17} aria-hidden="true" />
            <span>{t("ui.previewShort")}</span>
            <b>
              {t("ui.sessionEvents", { count: number(state.audit.length) })}
            </b>
          </summary>
          <p>{t("ui.preview")}</p>
        </details>
        {notice && (
          <p
            className={notice.error ? css.error : css.success}
            role={notice.error ? "alert" : "status"}
          >
            {t(notice.error ? `error.${notice.key}` : `ui.${notice.key}`)}
          </p>
        )}
        <div
          className={css.workspace}
          data-design={page.design}
          data-pharma-workspace
        >
          <Workspace slug={slug} />
        </div>
        <div className={css.footerLinks}>
          <Link href={pharmaHref(next.slug)}>
            <span>{t("ui.continue")}</span>
            <b>{t(`pages.${next.slug}.title`)}</b>
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
          <div>
            <span>{t("ui.exploreRelated")}</span>
            <div className={css.linked}>
              <Link href="/apps/manufacturing/production-orders">
                {t("ui.manufacturing")}
              </Link>
              <Link href="/apps/quality/non-conformance">QMS</Link>
              <Link href="/apps/accounting/items-products">
                {t("ui.inventory")}
              </Link>
            </div>
            <small>{t("ui.integrationNote")}</small>
          </div>
          <LiveDemoButton />
        </div>
      </div>
      <Dialog open={confirm} onOpenChange={setConfirm}>
        <PharmaDialogContent className={css.dialog} closeLabel={t("ui.cancel")}>
          <DialogTitle>{t("ui.reset")}</DialogTitle>
          <DialogDescription>{t("ui.resetConfirm")}</DialogDescription>
          <div className={css.actions}>
            <Button onClick={() => setConfirm(false)}>{t("ui.cancel")}</Button>
            <Button
              primary
              onClick={() => {
                reset();
                setConfirm(false);
              }}
            >
              {t("ui.confirmReset")}
            </Button>
          </div>
        </PharmaDialogContent>
      </Dialog>
    </main>
  );
}
