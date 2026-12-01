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
  Stat,
  css,
} from "../ui";
import { recordsOf } from "../model";
export default function Recalls() {
  const { t, state, role, run, number } = usePharma();
  const { rows, record, select } = useRecords("recalls");
  if (!record) return null;
  const affected = recordsOf(state, "distribution-genealogy").filter(
    (r) =>
      r.phase === "approved" &&
      r.related.some((id) => record.related.includes(id)),
  );
  const acknowledged = affected.filter((r) =>
    record.checks.includes("ack:" + r.id),
  ).length;
  return (
    <>
      <RecordTools kind="recalls" record={record} onSelect={select} />
      <div className={css.split}>
        <Panel title={t("copy.recallScope")}>
          <Picker rows={rows} record={record} select={select} />
          <div className={css.bands}>
            <Stat
              label={t("copy.affectedShipments")}
              value={number(affected.length)}
            />
            <Stat
              label={t("copy.acknowledged")}
              value={number(acknowledged) + " / " + number(affected.length)}
            />
          </div>
          <Note>{t("copy.recallNote")}</Note>
          <ReviewActions record={record} />
          <ReasonAction
            record={record}
            type="close"
            label="close"
            disabled={role !== "reviewer" || record.phase !== "approved"}
          />
        </Panel>
        <Panel title={t("copy.contactReconciliation")}>
          <div className={css.timeline}>
            {affected.map((r) => (
              <article key={r.id}>
                <strong>{r.fields.customer}</strong>
                <p>{r.id}</p>
                <label>
                  <input
                    type="checkbox"
                    checked={record.checks.includes("ack:" + r.id)}
                    disabled={
                      role !== "reviewer" || record.phase !== "approved"
                    }
                    onChange={() =>
                      run({
                        type: "check",
                        id: record.id,
                        version: record.version,
                        check: "ack:" + r.id,
                      })
                    }
                  />
                  {t("copy.acknowledged")}
                </label>
              </article>
            ))}
          </div>
          {!affected.length && <Note>{t("ui.empty")}</Note>}
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
