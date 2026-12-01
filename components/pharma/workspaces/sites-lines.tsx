"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReviewActions,
  Details,
  RecordTable,
  Note,
  Stat,
  css,
} from "../ui";
import { Factory } from "lucide-react";
export default function Sites() {
  const { t, number } = usePharma();
  const { rows, record, select } = useRecords("sites-lines");
  if (!record) return null;
  return (
    <>
      <RecordTools kind="sites-lines" record={record} onSelect={select} />
      <div className={css.split}>
        <Panel title={t("copy.facilityLayout")}>
          <div className={css.facility}>
            <div className={css.tiles}>
              {rows.map((r) => (
                <button
                  key={r.id}
                  className={css.tile}
                  aria-pressed={r.id === record.id}
                  onClick={() => select(r.id)}
                >
                  <Factory size={28} aria-hidden="true" />
                  <strong>{r.name}</strong>
                  <small>
                    {r.fields.area} · {number(Number(r.fields.quantity))}{" "}
                    {t("ui.units")}
                  </small>
                </button>
              ))}
            </div>
          </div>
        </Panel>
        <Panel title={t("copy.lineProfile")}>
          <Picker rows={rows} record={record} select={select} />
          <div className={css.bands}>
            <Stat
              label={t("copy.plannedCapacity")}
              value={number(Number(record.fields.quantity))}
            />
          </div>
          <Note>{t("copy.capacityNote")}</Note>
          <ReviewActions record={record} />
          <Details record={record} />
        </Panel>
      </div>
      <details className={css.details}>
        <summary>{t("ui.records")}</summary>
        <RecordTable kind="sites-lines" onSelect={select} />
      </details>
    </>
  );
}
