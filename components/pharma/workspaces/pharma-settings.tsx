"use client";
import { usePharma, Panel, Button, Field, css } from "../ui";
import { pharmaHref } from "../registry";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
export default function Settings() {
  const { t, state, role, run } = usePharma();
  const [date, setDate] = useState(state.settings.referenceDate),
    [days, setDays] = useState(String(state.settings.reviewDays)),
    [retention, setRetention] = useState(String(state.settings.retentionDays)),
    [reason, setReason] = useState("");
  return (
    <>
      <div className={css.split}>
        <Panel title={t("copy.planningConfiguration")}>
          <form
            className={css.editor}
            onSubmit={(e) => {
              e.preventDefault();
              run({
                type: "settings",
                referenceDate: date,
                reviewDays: Number(days),
                retentionDays: Number(retention),
                reason,
              });
            }}
          >
            <Field label={t("ui.referenceDate")}>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </Field>
            <Field label={t("copy.reviewDays")}>
              <input
                type="number"
                min="1"
                max="365"
                required
                value={days}
                onChange={(e) => setDays(e.target.value)}
              />
            </Field>
            <Field label={t("copy.retentionDays")}>
              <input
                type="number"
                min="1"
                max="36500"
                required
                value={retention}
                onChange={(e) => setRetention(e.target.value)}
              />
            </Field>
            <Field label={t("ui.reason")}>
              <textarea
                minLength={3}
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </Field>
            <Button type="submit" primary disabled={role !== "reviewer"}>
              {t("ui.save")}
            </Button>
          </form>
        </Panel>
        <Panel title={t("copy.controlBoundaries")}>
          <div className={css.bands}>
            {["settingsNote", "permissionsNote", "validationNote"].map(
              (key) => (
                <div className={css.band} key={key}>
                  {t("copy." + key)}
                </div>
              ),
            )}
          </div>
          <div className={css.linked}>
            <Link href={pharmaHref("signatures-audit-trail")}>
              {t("pages.signatures-audit-trail.title")}
            </Link>
            <Link href={pharmaHref("retained-samples")}>
              {t("pages.retained-samples.title")}
            </Link>
          </div>
        </Panel>
      </div>
    </>
  );
}
