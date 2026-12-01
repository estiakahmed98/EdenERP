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
  Note,
  css,
} from "../ui";
import { Package } from "lucide-react";
export default function Packaging() {
  const { t } = usePharma();
  const { rows, record, select } = useRecords("packaging-instructions");
  if (!record) return null;
  return (
    <>
      <RecordTools
        kind="packaging-instructions"
        record={record}
        onSelect={select}
      />
      <Panel title={t("copy.packLine")}>
        <div className={css.tree}>
          {["lineClear", "labels", "reconciliation"].map((key) => (
            <div key={key}>
              <Package size={30} aria-hidden="true" />
              <p>{t("check." + key)}</p>
              <span className={css.badge}>
                {t(record.checks.includes(key) ? "ui.complete" : "ui.pending")}
              </span>
            </div>
          ))}
        </div>
        <div className={css.split}>
          <div>
            <Picker rows={rows} record={record} select={select} />
            <Checks
              record={record}
              keys={["lineClear", "labels", "reconciliation"]}
            />
          </div>
          <div>
            <Note>{t("copy.packagingNote")}</Note>
            <ReviewActions record={record} />
            <Details record={record} />
          </div>
        </div>
      </Panel>
    </>
  );
}
