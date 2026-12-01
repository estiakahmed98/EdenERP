"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Button,
  Field,
  Picker,
  RecordTools,
  ReviewActions,
  Details,
  Note,
  css,
} from "../ui";
import { incentive } from "../model";
import { useState } from "react";
export default function Incentives() {
  const { t, number } = usePharma();
  const { rows, record, select } = useRecords("market-incentives");
  const [draft, setDraft] = useState<Record<string, string>>({
    target: "10000",
    actual: "12000",
    rate: "3",
    cap: "500",
  });
  const result = incentive(
    Number(draft.target),
    Number(draft.actual),
    Number(draft.rate),
    Number(draft.cap),
  );
  if (!record) return null;
  return (
    <>
      <RecordTools kind="market-incentives" record={record} onSelect={select} />
      <Panel title={t("copy.incentiveSimulator")}>
        <div className={css.split}>
          <div className={css.formGrid}>
            {["target", "actual", "rate", "cap"].map((key) => (
              <Field key={key} label={t("field." + key)}>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={draft[key]}
                  onChange={(e) =>
                    setDraft({ ...draft, [key]: e.target.value })
                  }
                />
              </Field>
            ))}
          </div>
          <div>
            <div className={css.dial}>
              <strong>
                {result !== null && Object.values(draft).every((v) => v.trim())
                  ? number(result)
                  : "—"}
              </strong>
              <small>BDT</small>
            </div>
            <Note>{t("copy.incentiveNote")}</Note>
            <p className={css.note}>{t("copy.incentiveFormula")}</p>
          </div>
        </div>
      </Panel>
      <Panel title={t("copy.savedScenario")}>
        <Picker rows={rows} record={record} select={select} />
        <div className={css.actions}>
          <Button
            onClick={() =>
              setDraft(
                Object.fromEntries(
                  ["target", "actual", "rate", "cap"].map((k) => [
                    k,
                    String(record.fields[k]),
                  ]),
                ),
              )
            }
          >
            {t("ui.loadScenario")}
          </Button>
        </div>
        <ReviewActions record={record} />
        <Details record={record} />
      </Panel>
    </>
  );
}
