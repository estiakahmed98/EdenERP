"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReasonAction,
  Details,
  Note,
  css,
} from "../ui";
import { MapPin } from "lucide-react";
export default function FieldForce() {
  const { t, role, number } = usePharma();
  const { rows, record, select } = useRecords("field-force");
  if (!record) return null;
  return (
    <>
      <RecordTools kind="field-force" record={record} onSelect={select} />
      <Panel title={t("copy.territoryPlan")}>
        <div className={css.tiles}>
          {rows.map((r) => (
            <button
              key={r.id}
              className={css.tile}
              aria-pressed={r.id === record.id}
              onClick={() => select(r.id)}
            >
              <MapPin size={26} aria-hidden="true" />
              <strong>{r.fields.territory}</strong>
              <small>
                {r.id} · {number(Number(r.fields.quantity))}{" "}
                {t("copy.plannedCalls")}
              </small>
              <span className={css.badge}>
                {t("fieldStage.stage" + Number(r.fields.stage))}
              </span>
            </button>
          ))}
        </div>
      </Panel>
      <div className={css.split}>
        <Panel title={t("copy.visitJourney")}>
          <Picker rows={rows} record={record} select={select} />
          <div className={css.timeline}>
            {[0, 1, 2, 3].map((i) => (
              <article key={i}>
                <strong>{t("fieldStage.stage" + i)}</strong>
                <span className={css.badge}>
                  {t(
                    i <= Number(record.fields.stage)
                      ? "ui.complete"
                      : "ui.pending",
                  )}
                </span>
              </article>
            ))}
          </div>
        </Panel>
        <Panel title={t("copy.visitNotes")}>
          <Details record={record} />
          <Note>{t("copy.fieldNote")}</Note>
          <ReasonAction
            record={record}
            type="advance"
            label="advance"
            disabled={role !== "operator" || Number(record.fields.stage) >= 3}
          />
        </Panel>
      </div>
    </>
  );
}
