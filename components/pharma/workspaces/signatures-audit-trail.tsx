"use client";
import { usePharma, Panel, Button, Field, Note, exportRows, css } from "../ui";
import { useState } from "react";
export default function Audit() {
  const { t, state, timestamp } = usePharma();
  const [query, setQuery] = useState(""),
    [actor, setActor] = useState("all"),
    [selected, setSelected] = useState(0);
  const rows = state.audit.filter(
    (e) =>
      (actor === "all" || e.actor === actor) &&
      (e.recordId + e.reason + e.action)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const event =
    rows.find((e) => e.sequence === selected) ?? rows[rows.length - 1];
  return (
    <>
      <Panel title={t("copy.reviewAttestations")}>
        <Note>{t("copy.auditNote")}</Note>
        <div className={css.toolbar}>
          <Field label={t("ui.search")}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </Field>
          <Field label={t("ui.actor")}>
            <select value={actor} onChange={(e) => setActor(e.target.value)}>
              <option value="all">{t("ui.all")}</option>
              {["operator", "reviewer", "observer"].map((r) => (
                <option key={r} value={r}>
                  {t("role." + r)}
                </option>
              ))}
            </select>
          </Field>
          <Button
            onClick={() =>
              exportRows(
                "adon-pharma-session-audit.csv",
                [
                  t("ui.record"),
                  t("ui.actor"),
                  t("ui.action"),
                  t("ui.reason"),
                  t("ui.timestamp"),
                ],
                rows.map((e) => [
                  e.recordId,
                  t("role." + e.actor),
                  t("action." + e.action),
                  e.reason,
                  e.at,
                ]),
              )
            }
          >
            {t("ui.export")}
          </Button>
        </div>
      </Panel>
      <div className={css.wideSplit}>
        <Panel title={t("copy.eventTimeline")}>
          <div className={css.timeline}>
            {[...rows].reverse().map((e) => (
              <article key={e.sequence}>
                <strong>{e.recordId}</strong>
                <small>
                  {t("action." + e.action)} · {t("role." + e.actor)}
                </small>
                <Button onClick={() => setSelected(e.sequence)}>
                  {t("ui.inspect")}
                </Button>
              </article>
            ))}
          </div>
          {!rows.length && <Note>{t("ui.empty")}</Note>}
        </Panel>
        <Panel title={t("copy.revisionDifference")}>
          {event ? (
            <>
              <p className={css.note}>
                {timestamp(event.at)} · {event.reason}
              </p>
              <div className={css.auditDiff}>
                <div>
                  <h3>{t("ui.before")}</h3>
                  <pre>{JSON.stringify(JSON.parse(event.before), null, 2)}</pre>
                </div>
                <div>
                  <h3>{t("ui.after")}</h3>
                  <pre>{JSON.stringify(JSON.parse(event.after), null, 2)}</pre>
                </div>
              </div>
            </>
          ) : (
            <Note>{t("ui.empty")}</Note>
          )}
        </Panel>
      </div>
    </>
  );
}
