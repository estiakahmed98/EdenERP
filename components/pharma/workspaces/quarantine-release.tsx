"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReasonAction,
  Observation,
  Trend,
  Details,
  Note,
  css,
} from "../ui";
import { Beaker } from "lucide-react";
export default function Quarantine() {
  const { t, role } = usePharma();
  const { rows, record, select } = useRecords("quarantine-release");
  if (!record) return null;
  return (
    <>
      <RecordTools
        kind="quarantine-release"
        record={record}
        onSelect={select}
      />
      <div className={css.wideSplit}>
        <Panel title={t("copy.lotQueue")}>
          <div className={css.tiles}>
            {rows.map((r) => (
              <button
                key={r.id}
                className={css.tile}
                aria-pressed={r.id === record.id}
                onClick={() => select(r.id)}
              >
                <Beaker size={24} aria-hidden="true" />
                <strong>{r.id}</strong>
                <small>{t("phase." + r.phase)}</small>
              </button>
            ))}
          </div>
          <Note>{t("copy.quarantineNote")}</Note>
        </Panel>
        <Panel title={t("copy.releaseBench")}>
          <Picker rows={rows} record={record} select={select} />
          <Observation record={record} />
          <Trend record={record} />
          <ReasonAction
            record={record}
            type="release"
            label="release"
            disabled={role !== "reviewer" || record.phase !== "quarantined"}
          />
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
