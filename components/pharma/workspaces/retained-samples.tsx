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
import { FlaskConical } from "lucide-react";
export default function Retained() {
  const { t, role, state, date } = usePharma();
  const { rows, record, select } = useRecords("retained-samples");
  const horizon = new Date(state.settings.referenceDate + "T00:00:00Z");
  horizon.setUTCDate(horizon.getUTCDate() + state.settings.retentionDays);
  if (!record) return null;
  return (
    <>
      <RecordTools kind="retained-samples" record={record} onSelect={select} />
      <Panel title={t("copy.sampleShelf")}>
        <div className={css.racks}>
          {rows.map((r) => (
            <button
              key={r.id}
              className={css.tile}
              aria-pressed={r.id === record.id}
              onClick={() => select(r.id)}
            >
              <FlaskConical size={32} aria-hidden="true" />
              <strong>{r.id}</strong>
              <small>
                {t(r.fields.checkedOut ? "ui.checkedOut" : "ui.onShelf")}
              </small>
            </button>
          ))}
        </div>
      </Panel>
      <div className={css.split}>
        <Panel title={t("copy.custodyDesk")}>
          <Picker rows={rows} record={record} select={select} />
          <Note>{t("copy.retentionNote")}</Note>
          <p className={css.note}>
            {t("copy.retentionHorizon")}:{" "}
            {date(horizon.toISOString().slice(0, 10))}
          </p>
          <ReasonAction
            record={record}
            type="custody"
            label={record.fields.checkedOut ? "returnSample" : "checkoutSample"}
            disabled={role !== "operator"}
          />
          <Details record={record} />
        </Panel>
        <Panel title={t("copy.sampleHistory")}>
          <div className={css.timeline}>
            {state.audit
              .filter((e) => e.recordId === record.id)
              .map((e) => (
                <article key={e.sequence}>
                  <strong>{t("action." + e.action)}</strong>
                  <p>{e.reason}</p>
                </article>
              ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
