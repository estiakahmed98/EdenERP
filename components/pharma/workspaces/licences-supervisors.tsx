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
import { useState } from "react";
export default function Licences() {
  const { t, state, date } = usePharma();
  const { rows, record, select } = useRecords("licences-supervisors");
  const [asOf, setAsOf] = useState(state.settings.referenceDate);
  const horizon = new Date(
    (asOf || state.settings.referenceDate) + "T00:00:00Z",
  );
  horizon.setUTCDate(horizon.getUTCDate() + state.settings.reviewDays);
  const reviewEnd = Number.isFinite(horizon.getTime())
    ? horizon.toISOString().slice(0, 10)
    : state.settings.referenceDate;
  if (!record) return null;
  return (
    <>
      <RecordTools
        kind="licences-supervisors"
        record={record}
        onSelect={select}
      />
      <div className={css.wideSplit}>
        <Panel title={t("copy.reviewCalendar")}>
          <Field label={t("ui.viewDate")}>
            <input
              type="date"
              value={asOf}
              onChange={(e) => setAsOf(e.target.value)}
            />
          </Field>
          <Note>{t("copy.expiryNote")}</Note>
          <Picker rows={rows} record={record} select={select} />
        </Panel>
        <Panel title={t("copy.expiryTimeline")}>
          <div className={css.timeline}>
            {rows.map((r) => (
              <article key={r.id}>
                <strong>{r.name}</strong>
                <p>{date(String(r.fields.date))}</p>
                <small>
                  {t("field.supervisor")}: {r.fields.supervisor}
                </small>
                <span className={css.badge}>
                  {t(
                    String(r.fields.date) < asOf
                      ? "ui.expired"
                      : String(r.fields.date) <= reviewEnd
                        ? "ui.reviewSoon"
                        : "ui.inDate",
                  )}
                </span>
                <Button onClick={() => select(r.id)}>{t("ui.select")}</Button>
              </article>
            ))}
          </div>
          <ReviewActions record={record} />
          <Details record={record} />
        </Panel>
      </div>
    </>
  );
}
