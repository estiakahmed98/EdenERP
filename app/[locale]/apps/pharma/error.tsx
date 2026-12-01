"use client";
import { useTranslations } from "next-intl";
import css from "@/components/pharma/pharma.module.css";

export default function PharmaError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const t = useTranslations("pages.pharmaApp.ui");
  return (
    <main className={css.pharma}>
      <div className={css.wrap}>
        <div className={css.panel} role="alert">
          <p>{t("loadError")}</p>
          <button type="button" className={css.button} onClick={retry}>
            {t("retry")}
          </button>
        </div>
      </div>
    </main>
  );
}
