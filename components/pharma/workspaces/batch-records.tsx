"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReasonAction,
  Checks,
  Details,
  Note,
  css,
} from "../ui";
import { pharmaHref } from "../registry";
import { Link } from "@/i18n/navigation";
export default function Batch() {
  const { t, role, state } = usePharma();
  const { rows, record, select } = useRecords("batch-records");
  if (!record) return null;
  const stage = Number(record.fields.stage);
  return (
    <>
      <RecordTools kind="batch-records" record={record} onSelect={select} />
      <Panel title={t("copy.batchLifecycle")}>
        <Picker rows={rows} record={record} select={select} />
        <div className={css.steps}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} data-active={i <= stage}>
              <b>{t("batch.stage" + i)}</b>
            </div>
          ))}
        </div>
        <div className={css.split}>
          <div>
            <Checks record={record} keys={["batchQC"]} />
            <div className={css.actions}>
              <ReasonAction
                record={record}
                type="advance"
                label="advance"
                disabled={
                  role !== "operator" || stage >= 5 || record.phase !== "draft"
                }
              />
              <ReasonAction
                record={record}
                type="release"
                label="release"
                disabled={
                  role !== "reviewer" || stage !== 5 || record.phase !== "draft"
                }
              />
            </div>
            <Note>{t("copy.batchNote")}</Note>
          </div>
          <div className={css.timeline}>
            {record.related
              .map((id) => state.records.find((r) => r.id === id))
              .filter((r) => r !== undefined)
              .map((r) => (
                <article key={r.id}>
                  <strong>{r.id}</strong>
                  <Link href={pharmaHref(r.kind)}>
                    {t("pages." + r.kind + ".title")} · {t("phase." + r.phase)}
                  </Link>
                </article>
              ))}
          </div>
        </div>
        <Details record={record} />
      </Panel>
    </>
  );
}
