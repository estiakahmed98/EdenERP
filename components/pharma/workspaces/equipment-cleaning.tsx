"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReviewActions,
  Checks,
  Details,
  css,
} from "../ui";
import { Settings2 } from "lucide-react";
export default function Equipment() {
  const { t, state, date } = usePharma();
  const { rows, record, select } = useRecords("equipment-cleaning");
  if (!record) return null;
  return (
    <>
      <RecordTools
        kind="equipment-cleaning"
        record={record}
        onSelect={select}
      />
      <div className={css.tiles}>
        {rows.map((r) => (
          <button
            key={r.id}
            className={css.tile}
            aria-pressed={r.id === record.id}
            onClick={() => select(r.id)}
          >
            <Settings2 size={31} aria-hidden="true" />
            <strong>{r.id}</strong>
            <small>
              {t(r.fields.clean ? "ui.clean" : "ui.needsCleaning")} ·{" "}
              {date(String(r.fields.date))}
            </small>
            <span className={css.badge}>
              {t(
                String(r.fields.date) < state.settings.referenceDate
                  ? "ui.expired"
                  : "ui.inDate",
              )}
            </span>
          </button>
        ))}
      </div>
      <div className={css.split}>
        <Panel title={t("copy.cleaningTurnaround")}>
          <Picker rows={rows} record={record} select={select} />
          <Checks record={record} keys={["cleaning", "inspection", "log"]} />
          <ReviewActions record={record} />
        </Panel>
        <Panel title={t("copy.equipmentLog")}>
          <Details record={record} />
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
