"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReviewActions,
  ReasonAction,
  Details,
  Note,
  css,
} from "../ui";
import { recordsOf } from "../model";
import { Target } from "lucide-react";
export default function Tenders() {
  const { t, state, role, number, percent: formatPercent } = usePharma();
  const { rows, record, select } = useRecords("tenders-targets");
  if (!record) return null;
  const fulfilled = recordsOf(state, "distribution-genealogy")
    .filter((r) => r.phase === "approved" && r.related.includes(record.id))
    .reduce((sum, r) => sum + Number(r.fields.quantity), 0);
  const percent = Math.min(
    100,
    (fulfilled / Number(record.fields.quantity)) * 100,
  );
  return (
    <>
      <RecordTools kind="tenders-targets" record={record} onSelect={select} />
      <Panel title={t("copy.bidPipeline")}>
        <div className={css.kanban}>
          {[0, 1, 2, 3].map((stage) => (
            <section key={stage}>
              <h3>{t("tenderStage.stage" + stage)}</h3>
              {rows
                .filter((r) => Number(r.fields.stage) === stage)
                .map((r) => (
                  <button
                    key={r.id}
                    className={css.tile}
                    onClick={() => select(r.id)}
                    aria-pressed={r.id === record.id}
                  >
                    <Target size={20} aria-hidden="true" />
                    <strong>{r.id}</strong>
                  </button>
                ))}
            </section>
          ))}
        </div>
      </Panel>
      <div className={css.split}>
        <Panel title={t("copy.targetLens")}>
          <Picker rows={rows} record={record} select={select} />
          <div className={css.dial}>
            <strong>{formatPercent(percent)}</strong>
            <small>
              {number(fulfilled)} / {number(Number(record.fields.quantity))}
            </small>
          </div>
          <Note>{t("copy.tenderNote")}</Note>
        </Panel>
        <Panel title={t("copy.bidReview")}>
          <ReasonAction
            record={record}
            type="advance"
            label="advance"
            disabled={
              role !== "operator" ||
              record.phase !== "draft" ||
              Number(record.fields.stage) >= 3
            }
          />
          <ReviewActions record={record} />
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
