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
import { ShieldCheck } from "lucide-react";
export default function Change() {
  const { t, role, run } = usePharma();
  const { rows, record, select } = useRecords("change-control");
  if (!record) return null;
  return (
    <>
      <RecordTools kind="change-control" record={record} onSelect={select} />
      <Panel title={t("copy.impactReview")}>
        <div className={css.split}>
          <div>
            <Picker rows={rows} record={record} select={select} />
            <div className={css.dial}>
              <ShieldCheck size={43} aria-hidden="true" />
              <small>{t("copy.controlledChange")}</small>
            </div>
            <Details record={record} />
          </div>
          <div>
            <Checks record={record} keys={["impact", "documents"]} />
            <ReviewActions record={record} />
            <div className={css.checklist}>
              {["implementation", "verification"].map((key) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={record.checks.includes(key)}
                    disabled={
                      record.phase !== "approved" ||
                      (key === "implementation"
                        ? role !== "operator"
                        : role !== "reviewer" ||
                          !record.checks.includes("implementation"))
                    }
                    onChange={() =>
                      run({
                        type: "check",
                        id: record.id,
                        version: record.version,
                        check: key,
                      })
                    }
                  />
                  <span>{t("check." + key)}</span>
                </label>
              ))}
            </div>
            <ReasonAction
              record={record}
              type="close"
              label="close"
              disabled={role !== "reviewer" || record.phase !== "approved"}
            />
            <Note>{t("copy.changeNote")}</Note>
          </div>
        </div>
      </Panel>
    </>
  );
}
