"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Field,
  Picker,
  RecordTools,
  ReviewActions,
  Details,
  Note,
  Stat,
  css,
} from "../ui";
import { useState } from "react";
export default function Formulas() {
  const { t, number, percent } = usePharma();
  const { rows, record, select } = useRecords("master-formulas");
  const [scale, setScale] = useState("100");
  if (!record) return null;
  const qty = Number(scale),
    a = Number(record.fields.componentA),
    b = Number(record.fields.componentB);
  return (
    <>
      <RecordTools kind="master-formulas" record={record} onSelect={select} />
      <div className={css.split}>
        <Panel title={t("copy.compositionStudio")}>
          <Picker rows={rows} record={record} select={select} />
          <div className={css.composition}>
            <span style={{ width: a + "%" }}>{percent(a)}</span>
            <span style={{ width: b + "%" }}>{percent(b)}</span>
          </div>
          <div className={css.inlineValues}>
            <span>
              {t("field.componentA")}: {percent(a)}
            </span>
            <span>
              {t("field.componentB")}: {percent(b)}
            </span>
          </div>
          <ReviewActions record={record} />
          <Details record={record} />
        </Panel>
        <Panel title={t("copy.scaleFormula")}>
          <Field label={t("copy.plannedQuantity")}>
            <input
              type="number"
              min="0.01"
              max="1000000000"
              value={scale}
              onChange={(e) => setScale(e.target.value)}
            />
          </Field>
          <div className={css.bands}>
            <Stat
              label={t("field.componentA")}
              value={
                qty > 0 && Number.isFinite(qty) ? number((qty * a) / 100) : "—"
              }
            />
            <Stat
              label={t("field.componentB")}
              value={
                qty > 0 && Number.isFinite(qty) ? number((qty * b) / 100) : "—"
              }
            />
          </div>
          <Note>{t("copy.formulaNote")}</Note>
        </Panel>
      </div>
    </>
  );
}
