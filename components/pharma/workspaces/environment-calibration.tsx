"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReviewActions,
  Observation,
  Trend,
  Details,
  Note,
  Stat,
  css,
} from "../ui";
import { Thermometer } from "lucide-react";
export default function Environment() {
  const { t, state, number, date } = usePharma();
  const { rows, record, select } = useRecords("environment-calibration");
  if (!record) return null;
  return (
    <>
      <RecordTools
        kind="environment-calibration"
        record={record}
        onSelect={select}
      />
      <Panel title={t("copy.environmentGrid")}>
        <div className={css.tiles}>
          {rows.map((r) => (
            <button
              key={r.id}
              className={css.tile}
              aria-pressed={r.id === record.id}
              onClick={() => select(r.id)}
            >
              <Thermometer size={29} aria-hidden="true" />
              <strong>{r.id}</strong>
              <small>
                {r.observations.length
                  ? number(r.observations[r.observations.length - 1]!.value)
                  : t("ui.empty")}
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
      </Panel>
      <div className={css.split}>
        <Panel title={t("copy.monitoringBench")}>
          <Picker rows={rows} record={record} select={select} />
          <Observation record={record} />
          <Trend record={record} />
        </Panel>
        <Panel title={t("copy.calibrationWindow")}>
          <Stat
            label={t("field.date")}
            value={date(String(record.fields.date))}
          />
          <Note>{t("copy.calibrationNote")}</Note>
          <ReviewActions record={record} />
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
