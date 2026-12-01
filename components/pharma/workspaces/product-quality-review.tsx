"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReviewActions,
  Details,
  Note,
  Stat,
  css,
} from "../ui";
import { recordsOf } from "../model";
import { pharmaHref } from "../registry";
import { Link } from "@/i18n/navigation";
export default function Pqr() {
  const { t, state, number } = usePharma();
  const { rows, record, select } = useRecords("product-quality-review");
  if (!record) return null;
  const kinds = ["batch-records", "deviations-oos", "gmp-capa"] as const;
  return (
    <>
      <RecordTools
        kind="product-quality-review"
        record={record}
        onSelect={select}
      />
      <Panel title={t("copy.reviewLens")}>
        <div className={css.tiles}>
          {kinds.map((kind) => (
            <Stat
              key={kind}
              label={t("pages." + kind + ".title")}
              value={number(recordsOf(state, kind).length)}
            />
          ))}
        </div>
        <Note>{t("copy.pqrNote")}</Note>
      </Panel>
      <div className={css.split}>
        <Panel title={t("copy.signalLedger")}>
          <div className={css.bands}>
            {kinds.map((kind) => (
              <div className={css.band} key={kind}>
                <Link href={pharmaHref(kind)}>
                  {t("pages." + kind + ".title")}
                </Link>
                <p>
                  {number(
                    recordsOf(state, kind).filter(
                      (r) => r.phase === "closed" || r.phase === "released",
                    ).length,
                  )}{" "}
                  / {number(recordsOf(state, kind).length)} {t("ui.complete")}
                </p>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title={t("copy.freezeReview")}>
          <Picker rows={rows} record={record} select={select} />
          <ReviewActions record={record} />
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
