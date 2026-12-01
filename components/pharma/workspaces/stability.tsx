"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Button,
  Picker,
  RecordTools,
  Observation,
  Trend,
  Details,
  Note,
  css,
} from "../ui";
import { pharmaRecordHref } from "../registry";
import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Link } from "@/i18n/navigation";
export default function Stability() {
  const { t, role, state, run, date } = usePharma();
  const { rows, record, select } = useRecords("stability");
  const [deviation, setDeviation] = useState("");
  if (!record) return null;
  const outside = record.observations.some(
    (o) =>
      o.value < Number(record.fields.lower) ||
      o.value > Number(record.fields.upper),
  );
  return (
    <>
      <RecordTools kind="stability" record={record} onSelect={select} />
      <div className={css.wideSplit}>
        <Panel title={t("copy.studySchedule")}>
          <Picker rows={rows} record={record} select={select} />
          <div className={css.timeline}>
            {record.observations.map((o) => (
              <article key={o.day}>
                <CalendarDays size={19} aria-hidden="true" />
                <strong>{date(o.day)}</strong>
                <small>{t("ui.observation")}</small>
              </article>
            ))}
          </div>
        </Panel>
        <Panel title={t("copy.stabilityTrend")}>
          <Trend record={record} />
          <Observation record={record} />
          <Note>{t("copy.stabilityNote")}</Note>
          {outside && (
            <div className={css.error}>
              <p>{t("copy.outsideLimits")}</p>
              <Button
                disabled={role !== "operator"}
                onClick={() => {
                  const id = run({
                    type: "create",
                    kind: "deviations-oos",
                    name: "DEMO-OOS-" + (state.sequence + 1),
                    related: [record.id],
                  });
                  if (id) setDeviation(id);
                }}
              >
                {t("ui.openInvestigation")}
              </Button>
              {deviation && (
                <Link href={pharmaRecordHref("deviations-oos", deviation)}>
                  {t("ui.viewInvestigation")}
                </Link>
              )}
            </div>
          )}
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
