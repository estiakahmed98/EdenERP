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
import { AlertTriangle } from "lucide-react";
import { Link } from "@/i18n/navigation";
export default function Deviations() {
  const { t, state, role, run } = usePharma();
  const { rows, record, select } = useRecords("deviations-oos");
  const [created, setCreated] = useState("");
  if (!record) return null;
  return (
    <>
      <RecordTools kind="deviations-oos" record={record} onSelect={select} />
      <Panel title={t("copy.investigationBoard")}>
        <div className={css.kanban}>
          {[0, 1, 2, 3].map((stage) => (
            <section key={stage}>
              <h3>{t("investigation.stage" + stage)}</h3>
              {rows
                .filter((r) => Number(r.fields.stage) === stage)
                .map((r) => (
                  <button
                    key={r.id}
                    className={css.tile}
                    aria-pressed={r.id === record.id}
                    onClick={() => select(r.id)}
                  >
                    <AlertTriangle size={20} aria-hidden="true" />
                    <strong>{r.id}</strong>
                    <small>{t("phase." + r.phase)}</small>
                  </button>
                ))}
            </section>
          ))}
        </div>
      </Panel>
      <Panel title={t("copy.investigationDesk")}>
        <Picker rows={rows} record={record} select={select} />
        <div className={css.actions}>
          <ReasonAction
            record={record}
            type="advance"
            label="advance"
            disabled={
              role !== "operator" ||
              record.phase !== "draft" ||
              Number(record.fields.stage) >= 3
            }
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
                kind: "gmp-capa",
                name: "DEMO-CAPA-" + (state.sequence + 1),
                related: [record.id],
              });
              if (id) setCreated(id);
            }}
          >
            {t("ui.createCapa")}
          </Button>
          {created && (
            <Link href={pharmaRecordHref("gmp-capa", created)}>
              {t("ui.openCapa")}
            </Link>
          )}
        </div>
        <Note>{t("copy.deviationNote")}</Note>
        <Details record={record} />
      </Panel>
    </>
  );
}
