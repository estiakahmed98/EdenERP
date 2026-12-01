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
  css,
} from "../ui";
export default function Training() {
  const { t, role } = usePharma();
  const { rows, record, select } = useRecords("validation-training");
  if (!record) return null;
  return (
    <>
      <RecordTools
        kind="validation-training"
        record={record}
        onSelect={select}
      />
      <Panel title={t("copy.competencyMatrix")}>
        <div
          className={css.tableScroll}
          role="region"
          tabIndex={0}
          aria-label={t("copy.competencyMatrix")}
        >
          <table>
            <thead>
              <tr>
                <th>{t("field.staff")}</th>
                {["protocol", "evidence", "competency"].map((key) => (
                  <th key={key}>{t("check." + key)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>
                    <Button onClick={() => select(r.id)}>
                      {r.fields.staff} · {r.id}
                    </Button>
                  </td>
                  {["protocol", "evidence", "competency"].map((key) => (
                    <td key={key}>
                      {t(r.checks.includes(key) ? "ui.complete" : "ui.pending")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <div className={css.split}>
        <Panel title={t("copy.trainingEvidence")}>
          <Picker rows={rows} record={record} select={select} />
          <Checks
            record={record}
            keys={["protocol", "evidence", "competency"]}
          />
          <Note>{t("copy.trainingNote")}</Note>
        </Panel>
        <Panel title={t("copy.assessorReview")}>
          <ReviewActions record={record} />
          <ReasonAction
            record={record}
            type="close"
            label="close"
            disabled={role !== "reviewer" || record.phase !== "approved"}
          />
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
