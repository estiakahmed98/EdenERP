"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Button,
  Picker,
  RecordTools,
  ReasonAction,
  Details,
  Note,
  css,
} from "../ui";
import { pharmaRecordHref } from "../registry";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
export default function Complaints() {
  const { t, role, state, run } = usePharma();
  const { rows, record, select } = useRecords("complaints");
  const [linked, setLinked] = useState("");
  if (!record) return null;
  return (
    <>
      <RecordTools kind="complaints" record={record} onSelect={select} />
      <div className={css.wideSplit}>
        <Panel title={t("copy.complaintInbox")}>
          <div className={css.timeline}>
            {rows.map((r) => (
              <article key={r.id}>
                <strong>{r.id}</strong>
                <small>
                  {t("investigation.stage" + Number(r.fields.stage))}
                </small>
                <Button onClick={() => select(r.id)}>{t("ui.openCase")}</Button>
              </article>
            ))}
          </div>
        </Panel>
        <Panel title={t("copy.resolutionDesk")}>
          <Picker rows={rows} record={record} select={select} />
          <div className={css.steps}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} data-active={i <= Number(record.fields.stage)}>
                {t("investigation.stage" + i)}
              </div>
            ))}
          </div>
          <div className={css.actions}>
            <ReasonAction
              record={record}
              type="advance"
              label="advance"
              disabled={role !== "operator" || Number(record.fields.stage) >= 3}
            />
            <ReasonAction
              record={record}
              type="close"
              label="close"
              disabled={role !== "reviewer"}
            />
            <Button
              disabled={role !== "operator"}
              onClick={() => {
                const id = run({
                  type: "create",
                  kind: "deviations-oos",
                  name: "DEMO-DEV-" + (state.sequence + 1),
                  related: [...record.related],
                  fields: { note: record.id },
                });
                if (id) setLinked(id);
              }}
            >
              {t("ui.openInvestigation")}
            </Button>
            {linked && (
              <Link href={pharmaRecordHref("deviations-oos", linked)}>
                {t("ui.viewInvestigation")}
              </Link>
            )}
          </div>
          <Note>{t("copy.complaintNote")}</Note>
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
