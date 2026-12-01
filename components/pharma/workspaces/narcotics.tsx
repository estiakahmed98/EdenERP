"use client";
import { usePharma, Panel, Button, Field, Note, exportRows, css } from "../ui";
import { balance } from "../model";
import { useState } from "react";
export default function Narcotics() {
  const { t, state, role, run, number, timestamp } = usePharma();
  const [direction, setDirection] = useState("in"),
    [qty, setQty] = useState("1"),
    [reference, setReference] = useState("");
  return (
    <>
      <div className={css.split}>
        <Panel title={t("copy.controlledBalance")}>
          <div className={css.dial}>
            <strong>{number(balance(state))}</strong>
            <small>{t("ui.units")}</small>
          </div>
          <Note>{t("copy.controlledNote")}</Note>
        </Panel>
        <Panel title={t("copy.movementDesk")}>
          <form
            className={css.editor}
            onSubmit={(e) => {
              e.preventDefault();
              const id = run({
                type: "movement",
                direction: direction as "in" | "out",
                amount: qty.trim() ? Number(qty) : NaN,
                reference,
              });
              if (id) {
                setReference("");
                setQty("1");
              }
            }}
          >
            <Field label={t("ui.direction")}>
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
              >
                <option value="in">{t("ui.receipt")}</option>
                <option value="out">{t("ui.issue")}</option>
              </select>
            </Field>
            <Field label={t("field.quantity")}>
              <input
                required
                type="number"
                min="0.01"
                step="any"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </Field>
            <Field label={t("ui.reference")}>
              <input
                required
                minLength={3}
                maxLength={150}
                value={reference}
                onChange={(e) => setReference(e.target.value)}
              />
            </Field>
            <Button type="submit" primary disabled={role !== "reviewer"}>
              {t("ui.recordMovement")}
            </Button>
          </form>
        </Panel>
      </div>
      <Panel title={t("copy.appendOnlyLedger")}>
        <div className={css.timeline}>
          {state.movements.map((m) => (
            <article key={m.id}>
              <strong>
                {m.id} · {t(m.direction === "in" ? "ui.receipt" : "ui.issue")} ·{" "}
                {number(m.amount)}
              </strong>
              <p>{m.reference}</p>
              <small>{timestamp(m.at)}</small>
            </article>
          ))}
        </div>
        {!state.movements.length && <Note>{t("ui.empty")}</Note>}
        <Button
          onClick={() =>
            exportRows(
              "adon-pharma-controlled-demo.csv",
              [
                t("ui.record"),
                t("ui.direction"),
                t("field.quantity"),
                t("ui.reference"),
              ],
              state.movements.map((m) => [
                m.id,
                t(m.direction === "in" ? "ui.receipt" : "ui.issue"),
                m.amount,
                m.reference,
              ]),
            )
          }
        >
          {t("ui.export")}
        </Button>
      </Panel>
    </>
  );
}
