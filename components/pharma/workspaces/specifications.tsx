"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReviewActions,
  Details,
  Note,
  css,
} from "../ui";
export default function Specifications() {
  const { t, number } = usePharma();
  const { rows, record, select } = useRecords("specifications");
  if (!record) return null;
  const low = Number(record.fields.lower),
    high = Number(record.fields.upper);
  return (
    <>
      <RecordTools kind="specifications" record={record} onSelect={select} />
      <Panel title={t("copy.acceptanceWindow")}>
        <div className={css.split}>
          <div>
            <Picker rows={rows} record={record} select={select} />
            <Note>{t("copy.limitsNote")}</Note>
            <ReviewActions record={record} />
          </div>
          <div>
            <div className={css.dial}>
              <strong>{number(high - low)}</strong>
              <small>{t("copy.demonstrationRange")}</small>
            </div>
            <div className={css.inlineValues}>
              <span>
                {t("field.lower")}: {number(low)}
              </span>
              <span>
                {t("field.upper")}: {number(high)}
              </span>
              <span>{record.fields.unit}</span>
            </div>
          </div>
        </div>
        <Details record={record} />
      </Panel>
    </>
  );
}
