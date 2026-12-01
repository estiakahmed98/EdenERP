"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReviewActions,
  ReasonAction,
  Checks,
  Details,
  Note,
  css,
} from "../ui";
import { CircleDot } from "lucide-react";
export default function Capa() {
  const { t, role } = usePharma();
  const { rows, record, select } = useRecords("gmp-capa");
  if (!record) return null;
  return (
    <>
      <RecordTools kind="gmp-capa" record={record} onSelect={select} />
      <div className={css.wideSplit}>
        <Panel title={t("copy.causeToAction")}>
          <div className={css.timeline}>
            {["rootCause", "implementation", "effectiveness"].map((key) => (
              <article key={key}>
                <CircleDot size={20} aria-hidden="true" />
                <strong>{t("check." + key)}</strong>
              </article>
            ))}
          </div>
        </Panel>
        <Panel title={t("copy.effectivenessDesk")}>
          <Picker rows={rows} record={record} select={select} />
          <Checks record={record} keys={["rootCause", "implementation"]} />
          <Note>{t("copy.capaNote")}</Note>
          <ReviewActions record={record} />
          <div className={css.actions}>
            <ReasonAction
              record={record}
              type="effectiveness"
              label="effectiveness"
              disabled={role !== "reviewer" || record.phase !== "review"}
            />
            <ReasonAction
              record={record}
              type="close"
              label="close"
              disabled={
                role !== "reviewer" ||
                record.phase !== "review" ||
                !record.fields.effective
              }
            />
          </div>
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
