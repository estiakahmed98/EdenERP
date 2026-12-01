"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Button,
  Picker,
  RecordTools,
  ReviewActions,
  Details,
  Note,
  css,
} from "../ui";
import { recordsOf } from "../model";
import { pharmaRecordHref } from "../registry";
import { Link } from "@/i18n/navigation";
export default function Sources() {
  const { t, state } = usePharma();
  const { rows, record, select } = useRecords("approved-sources");
  if (!record) return null;
  return (
    <>
      <RecordTools kind="approved-sources" record={record} onSelect={select} />
      <Panel title={t("copy.sourcingMatrix")}>
        <div
          className={css.matrix}
          role="region"
          tabIndex={0}
          aria-label={t("copy.sourcingMatrix")}
          style={{
            gridTemplateColumns: `minmax(140px,1fr) repeat(${rows.length},minmax(160px,1fr))`,
          }}
        >
          <div>{t("field.material")}</div>
          {rows.map((r) => (
            <div key={r.id}>
              <b>{r.fields.supplier}</b>
            </div>
          ))}
          <div>DEMO-RM01</div>
          {rows.map((r) => (
            <div key={r.id}>
              <span className={css.badge}>{t("phase." + r.phase)}</span>
              <p>
                {r.related.length} {t("ui.linkedRecords")}
              </p>
              <Button onClick={() => select(r.id)}>{t("ui.select")}</Button>
            </div>
          ))}
        </div>
        <Note>{t("copy.sourceNote")}</Note>
      </Panel>
      <div className={css.split}>
        <Panel title={t("copy.sourceReview")}>
          <Picker rows={rows} record={record} select={select} />
          <ReviewActions record={record} />
          <Details record={record} />
        </Panel>
        <Panel title={t("copy.downstreamLots")}>
          <div className={css.timeline}>
            {recordsOf(state, "quarantine-release")
              .filter((r) => r.related.includes(record.id))
              .map((r) => (
                <article key={r.id}>
                  <strong>{r.id}</strong>
                  <Link href={pharmaRecordHref("quarantine-release", r.id)}>
                    {t("ui.openWorkbench")}
                  </Link>
                </article>
              ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
