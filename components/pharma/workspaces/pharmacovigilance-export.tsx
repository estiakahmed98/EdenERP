"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Button,
  Picker,
  RecordTools,
  ReviewActions,
  ReasonAction,
  Checks,
  Details,
  Note,
  exportRows,
  css,
} from "../ui";
import { Siren } from "lucide-react";
export default function Safety() {
  const { t, role } = usePharma();
  const { rows, record, select } = useRecords("pharmacovigilance-export");
  if (!record) return null;
  return (
    <>
      <RecordTools
        kind="pharmacovigilance-export"
        record={record}
        onSelect={select}
      />
      <div className={css.split}>
        <Panel title={t("copy.safetyInbox")}>
          <div className={css.timeline}>
            {rows.map((r) => (
              <article key={r.id}>
                <Siren size={25} aria-hidden="true" />
                <strong>{r.id}</strong>
                <p>{r.fields.market}</p>
                <Button onClick={() => select(r.id)}>{t("ui.openCase")}</Button>
              </article>
            ))}
          </div>
          <Note>{t("copy.pvNote")}</Note>
        </Panel>
        <Panel title={t("copy.exportReadiness")}>
          <Picker rows={rows} record={record} select={select} />
          <Checks
            record={record}
            keys={["triage", "documents", "verification"]}
          />
          <ReviewActions record={record} />
          <ReasonAction
            record={record}
            type="close"
            label="close"
            disabled={role !== "reviewer" || record.phase !== "approved"}
          />
          <Button
            onClick={() =>
              exportRows(
                "adon-pharma-export-demo.csv",
                [t("ui.record"), t("field.market"), t("ui.status")],
                [[record.id, record.fields.market, t("phase." + record.phase)]],
              )
            }
          >
            {t("ui.export")}
          </Button>
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
