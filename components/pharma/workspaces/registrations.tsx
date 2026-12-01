"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Button,
  Picker,
  RecordTools,
  ReviewActions,
  Checks,
  Details,
  Note,
  css,
} from "../ui";
import { FileCheck2 } from "lucide-react";
export default function Registrations() {
  const { t } = usePharma();
  const { rows, record, select } = useRecords("registrations");
  if (!record) return null;
  return (
    <>
      <RecordTools kind="registrations" record={record} onSelect={select} />
      <div className={css.wideSplit}>
        <Panel title={t("copy.dossierIndex")}>
          <div className={css.timeline}>
            {rows.map((r) => (
              <article key={r.id}>
                <FileCheck2 size={22} aria-hidden="true" />
                <strong>{r.name}</strong>
                <small>{r.fields.market}</small>
                <Button onClick={() => select(r.id)}>
                  {t("ui.openDossier")}
                </Button>
              </article>
            ))}
          </div>
        </Panel>
        <Panel title={t("copy.dossierChecklist")}>
          <Picker rows={rows} record={record} select={select} />
          <Checks record={record} keys={["identity", "documents", "market"]} />
          <Note>{t("copy.registrationNote")}</Note>
          <ReviewActions record={record} />
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
