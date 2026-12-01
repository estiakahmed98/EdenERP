"use client";
import { useTranslations } from "next-intl";
import css from "./pharma.module.css";

export default function LoadingWorkspace() {
  const t = useTranslations("pages.pharmaApp.ui");
  return (
    <div className={css.panel} role="status" aria-live="polite">
      {t("loading")}
    </div>
  );
}
