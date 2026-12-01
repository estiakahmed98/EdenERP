"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReviewActions,
  Details,
  RecordTable,
  Note,
  Stat,
  css,
} from "../ui";
import { recordsOf } from "../model";
export default function Samples() {
  const { t, state, number } = usePharma();
  const { rows, record, select } = useRecords("samples-promotion");
  if (!record) return null;
  const allocated = recordsOf(state, "samples-promotion")
    .filter((r) => r.phase === "approved")
    .reduce((sum, r) => sum + Number(r.fields.quantity), 0);
  return (
    <>
      <RecordTools kind="samples-promotion" record={record} onSelect={select} />
      <div className={css.split}>
        <Panel title={t("copy.allocationBalance")}>
          <div className={css.dial}>
            <strong>{number(100 - allocated)}</strong>
            <small>{t("ui.available")}</small>
          </div>
          <div className={css.composition}>
            <span style={{ width: allocated + "%" }}>{number(allocated)}</span>
            <span style={{ width: 100 - allocated + "%" }}>
              {number(100 - allocated)}
            </span>
          </div>
          <Note>{t("copy.samplesNote")}</Note>
        </Panel>
        <Panel title={t("copy.promotionReview")}>
          <Picker rows={rows} record={record} select={select} />
          <div className={css.bands}>
            <Stat
              label={t("field.representative")}
              value={record.fields.representative}
            />
            <Stat
              label={t("field.quantity")}
              value={number(Number(record.fields.quantity))}
            />
          </div>
          <ReviewActions record={record} />
          <Details record={record} />
        </Panel>
      </div>
      <RecordTable kind="samples-promotion" onSelect={select} />
    </>
  );
}
