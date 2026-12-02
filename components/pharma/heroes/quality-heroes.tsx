"use client";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  FileSearch,
  FlaskConical,
  MessageSquare,
  ShieldCheck,
  Truck,
  GitBranch,
} from "lucide-react";
import { recordsOf } from "../model";
import {
  Actions,
  Art,
  Caption,
  Frame,
  Intro,
  Lead,
  Label,
  Phase,
  Vial,
  useHero,
  s,
} from "./parts";
export function GenealogyHero() {
  const { h, state, rows, record } = useHero("distribution-genealogy");
  const [index, setIndex] = useState(0);
  const shipment = rows[index] ?? record;
  const batch = state.records.find(
    (r) => shipment?.related.includes(r.id) && r.kind === "batch-records",
  );
  const lots = state.records.filter(
    (r) => batch?.related.includes(r.id) && r.kind === "quarantine-release",
  );
  return (
    <Frame slug="distribution-genealogy" className={s.genealogyHero}>
      <Intro slug="distribution-genealogy" />
      <Lead slug="distribution-genealogy" />
      <figure className={s.genealogyCanvas}>
        <div className={s.genealogyRoots}>
          <Label>{h("materialLot")}</Label>
          {lots.map((r) => (
            <div key={r.id}>
              <FlaskConical size={20} aria-hidden="true" />
              <b>{r.id}</b>
              <Phase value={r.phase} />
            </div>
          ))}
        </div>
        <div className={s.genealogyCore}>
          <GitBranch size={29} aria-hidden="true" />
          <Label>{h("finishedBatch")}</Label>
          <strong>{batch?.id ?? "—"}</strong>
          {batch && <Phase value={batch.phase} />}
        </div>
        <div className={s.genealogyDestinations}>
          <Label>{h("shipment")}</Label>
          {rows.slice(0, 3).map((r, i) => (
            <button
              type="button"
              aria-pressed={i === index}
              key={r.id}
              onClick={() => setIndex(i)}
            >
              <Truck size={19} aria-hidden="true" />
              <span>
                <b>{r.id}</b>
                <small>{r.fields.customer}</small>
              </span>
              <Phase value={r.phase} />
            </button>
          ))}
        </div>
        <Caption />
      </figure>
      <Actions />
    </Frame>
  );
}
export function RecallsHero() {
  const { h, t, state, record, number } = useHero("recalls");
  const affected = recordsOf(state, "distribution-genealogy").filter(
    (r) =>
      r.phase === "approved" &&
      r.related.some((id) => record?.related.includes(id)),
  );
  const acknowledged = affected.filter((r) =>
    record?.checks.includes("ack:" + r.id),
  ).length;
  return (
    <Frame
      slug="recalls"
      className={s.recallRoom}
      data-hold={record?.phase === "approved"}
    >
      <div className={s.recallEyeline}>
        <Label>{h("containment")}</Label>
        {record && <Phase value={record.phase} />}
      </div>
      <div className={s.recallComposition}>
        <figure className={s.recallScope}>
          <div className={s.recallRadar} aria-hidden="true">
            <i />
            <i />
            <i />
            <span />
          </div>
          <div className={s.recallIdentity}>
            <Label>{h("traceability")}</Label>
            <strong>{record?.related[0] ?? "—"}</strong>
          </div>
          <div className={s.recallMeasures}>
            <div>
              <b>{number(affected.length)}</b>
              <span>{t("copy.affectedShipments")}</span>
            </div>
            <div>
              <b>
                {number(acknowledged)}
                <small> / {number(affected.length)}</small>
              </b>
              <span>{h("acknowledgements")}</span>
            </div>
          </div>
          <div
            className={s.recoveryTrack}
            role="img"
            aria-label={`${h("acknowledgements")}: ${number(acknowledged)} / ${number(affected.length)}`}
          >
            <i
              style={{
                width: `${affected.length ? (acknowledged / affected.length) * 100 : 0}%`,
              }}
            />
          </div>
          <Caption>{t("copy.recallNote")}</Caption>
        </figure>
        <div className={s.recallCopy}>
          <Intro slug="recalls" />
          <Lead slug="recalls" />
          <Actions />
        </div>
      </div>
    </Frame>
  );
}
export function DeviationsHero() {
  const { h, t, record, number } = useHero("deviations-oos");
  return (
    <Frame slug="deviations-oos" className={s.investigationDesk}>
      <div className={s.investigationTab}>
        <FileSearch size={18} aria-hidden="true" />
        <Label>{h("investigation")}</Label>
        <span>{record?.id ?? "—"}</span>
      </div>
      <div className={s.investigationHeadline}>
        <Intro slug="deviations-oos" />
        <Lead slug="deviations-oos" />
      </div>
      <figure className={s.openDossier}>
        <div className={s.evidenceSheet}>
          <span className={s.dossierCorner} aria-hidden="true" />
          <Label>{h("findings")}</Label>
          <strong>{record?.id ?? "—"}</strong>
          {record && <Phase value={record.phase} />}
          <p>{record?.fields.note || t("copy.deviationNote")}</p>
          <div className={s.evidenceRules} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </div>
        <ol className={s.investigationRoute}>
          {["findings", "investigation", "rootCause", "action"].map(
            (key, i) => (
              <li
                key={key}
                data-active={i <= Number(record?.fields.stage ?? 0)}
              >
                <span>{number(i + 1)}</span>
                <b>{h(key)}</b>
                <ArrowRight size={16} aria-hidden="true" />
              </li>
            ),
          )}
        </ol>
        <Caption />
      </figure>
      <Actions />
    </Frame>
  );
}
export function CapaHero() {
  const { h, t, record } = useHero("gmp-capa");
  const steps = [
    ["rootCause", "rootCause"],
    ["implementation", "action"],
    ["effectiveness", "effectiveness"],
    ["followUp", "followUp"],
  ] as const;
  return (
    <Frame slug="gmp-capa" className={s.capaOrbit}>
      <figure className={s.capaLoop}>
        <svg viewBox="0 0 880 390" fill="none" aria-hidden="true">
          <path
            className={s.draw}
            d="M220 65C20 65 20 325 220 325h440c200 0 200-260 0-260Z"
            stroke="var(--hero-line)"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />
          <path
            d="m735 77 14 17-21-1M145 312l-14-17 21 1"
            stroke="var(--hero-blue)"
            strokeWidth="2"
          />
        </svg>
        <div className={s.capaCenter}>
          <Intro slug="gmp-capa" />
          {record && <Phase value={record.phase} />}
        </div>
        {steps.map(([key, label], i) => (
          <div className={`${s.loopNode} ${s["loopNode" + i]}`} key={key}>
            <span>
              {key === "effectiveness" ? (
                record?.fields.effective ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  i + 1
                )
              ) : record?.checks.includes(key) ? (
                <Check size={15} aria-hidden="true" />
              ) : (
                i + 1
              )}
            </span>
            <b>{h(label)}</b>
          </div>
        ))}
        <Caption>{t("copy.capaNote")}</Caption>
      </figure>
      <div className={s.capaFooter}>
        <Lead slug="gmp-capa" />
        <Actions />
      </div>
    </Frame>
  );
}
export function ChangeHero() {
  const { h, t, record } = useHero("change-control");
  return (
    <Frame slug="change-control" className={s.changeBridge}>
      <div className={s.changeHeading}>
        <Intro slug="change-control" />
        <Lead slug="change-control" />
      </div>
      <figure className={s.changeComparison}>
        <div className={s.beforePanel}>
          <Label>{h("before")}</Label>
          <div className={s.beforeContours} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <p>{h("impact")}</p>
          <b>{record?.fields.area ?? "—"}</b>
        </div>
        <div className={s.changeGate}>
          <ShieldCheck size={30} aria-hidden="true" />
          <Label>{h("internalReview")}</Label>
          {record && <Phase value={record.phase} />}
          <span className={s.bridgeArrows} aria-hidden="true">
            →
          </span>
        </div>
        <div className={s.afterPanel}>
          <Label>{h("after")}</Label>
          {["implementation", "verification"].map((key) => (
            <div className={s.changeCheck} key={key}>
              <span data-complete={record?.checks.includes(key)}>
                {record?.checks.includes(key) ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  "—"
                )}
              </span>
              <b>{t(`check.${key}`)}</b>
            </div>
          ))}
        </div>
        <Caption />
      </figure>
      <Actions />
    </Frame>
  );
}
export function ComplaintsHero() {
  const { h, t, rows, record } = useHero("complaints");
  const [index, setIndex] = useState(0);
  const r = rows[index] ?? record;
  return (
    <Frame slug="complaints" className={s.complaintEditorial}>
      <aside className={s.complaintInbox}>
        <MessageSquare size={25} aria-hidden="true" />
        <Label>{h("intake")}</Label>
        {rows.slice(0, 3).map((row, i) => (
          <button
            type="button"
            key={row.id}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <strong>{row.id}</strong>
            <Phase value={row.phase} />
          </button>
        ))}
      </aside>
      <div className={s.complaintCopy}>
        <Intro slug="complaints" />
        <Lead slug="complaints" />
        <Actions />
      </div>
      <figure className={s.resolutionSlip}>
        <span className={s.slipPin} aria-hidden="true" />
        <Label>{h("resolution")}</Label>
        <strong>{r?.id ?? "—"}</strong>
        <div className={s.complaintThread}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} data-active={i <= Number(r?.fields.stage ?? 0)}>
              <span />
              <b>{t(`investigation.stage${i}`)}</b>
            </div>
          ))}
        </div>
        <Caption />
      </figure>
    </Frame>
  );
}
export function PqrHero() {
  const { h, t, state, number } = useHero("product-quality-review");
  const kinds = ["batch-records", "deviations-oos", "gmp-capa"] as const;
  return (
    <Frame slug="product-quality-review" className={s.qualityIntelligence}>
      <div className={s.intelligenceMast}>
        <Label>{h("sessionScope")}</Label>
        <span>{h("qualitySignals")}</span>
      </div>
      <Intro slug="product-quality-review" />
      <figure className={s.intelligenceFigures}>
        {kinds.map((kind) => {
          const rows = recordsOf(state, kind);
          const done = rows.filter(
            (r) => r.phase === "closed" || r.phase === "released",
          ).length;
          return (
            <div key={kind}>
              <Label>{t(`pages.${kind}.title`)}</Label>
              <strong>{number(rows.length)}</strong>
              <div className={s.intelligenceBar} aria-hidden="true">
                <i
                  style={{
                    width: `${rows.length ? (done / rows.length) * 100 : 0}%`,
                  }}
                />
              </div>
              <small>
                {number(done)} / {number(rows.length)} · {t("ui.complete")}
              </small>
            </div>
          );
        })}
        <Caption>{t("copy.pqrNote")}</Caption>
      </figure>
      <div className={s.intelligenceFooter}>
        <Lead slug="product-quality-review" />
        <Actions />
      </div>
    </Frame>
  );
}
export function StabilityHero() {
  const { h, t, record, date, number } = useHero("stability");
  const readings = record?.observations ?? [];
  const [point, setPoint] = useState(0);
  const selected = readings[Math.min(point, readings.length - 1)];
  const low = Math.min(
      Number(record?.fields.lower ?? 0),
      ...readings.map((r) => r.value),
    ),
    high = Math.max(
      Number(record?.fields.upper ?? 10),
      ...readings.map((r) => r.value),
    );
  const span = high - low || 1;
  return (
    <Frame slug="stability" className={s.stabilityLandscape}>
      <div className={s.stabilityTop}>
        <Intro slug="stability" />
        <Actions />
      </div>
      <figure className={s.stabilityLab}>
        <div className={s.stabilitySample}>
          <Art label={h("pages.stability.visual")} viewBox="0 0 160 210">
            <path d="M12 180h136" stroke="var(--hero-line)" />
            <Vial x={47} y={23} />
          </Art>
          <small>{record?.id ?? "—"}</small>
        </div>
        <div className={s.stabilityChart}>
          <div className={s.stabilityReadout}>
            <Label>{h("recordedReadings")}</Label>
            <strong>{selected ? number(selected.value) : "—"}</strong>
            <small>{selected ? date(selected.day) : h("noMeasurements")}</small>
          </div>
          <Art label={h("pages.stability.visual")} viewBox="0 0 600 180">
            <path
              d="M12 150h576M12 20h576M12 85h576"
              stroke="var(--hero-line)"
              strokeDasharray="3 6"
            />
            <polyline
              points={readings
                .map(
                  (r, i) =>
                    `${25 + (i / Math.max(1, readings.length - 1)) * 550},${145 - ((r.value - low) / span) * 120}`,
                )
                .join(" ")}
              stroke="var(--hero-blue)"
              strokeWidth="3"
            />
            {readings.map((r, i) => (
              <circle
                key={r.day}
                cx={25 + (i / Math.max(1, readings.length - 1)) * 550}
                cy={145 - ((r.value - low) / span) * 120}
                r={point === i ? 6 : 4}
                fill="var(--hero-paper)"
                stroke="var(--hero-blue)"
                strokeWidth="2"
              />
            ))}
          </Art>
          <div className={s.stabilityDates}>
            {readings.map((r, i) => (
              <button
                type="button"
                aria-pressed={point === i}
                key={r.day}
                onClick={() => setPoint(i)}
              >
                {date(r.day)}
              </button>
            ))}
          </div>
        </div>
        <Caption>{t("copy.stabilityNote")}</Caption>
      </figure>
      <Lead slug="stability" />
    </Frame>
  );
}
export function EnvironmentHero() {
  const { h, t, rows, record, date, number } = useHero(
    "environment-calibration",
  );
  const [index, setIndex] = useState(0);
  const r = rows[index] ?? record;
  const latest = r?.observations.at(-1);
  return (
    <Frame slug="environment-calibration" className={s.environmentPlan}>
      <figure className={s.cleanroomMap}>
        <Art
          label={h("pages.environment-calibration.visual")}
          viewBox="0 0 620 340"
        >
          <path
            d="m45 112 285-90 242 130-286 146Z"
            fill="var(--hero-tint)"
            stroke="var(--hero-line)"
          />
          <path
            d="M45 112v46l241 151 286-151v-46M45 112l241 145 286-145"
            stroke="var(--hero-line)"
          />
          <path
            d="m180 70 245 136M350 86 188 178M286 257v52"
            stroke="var(--hero-blue)"
            strokeOpacity=".5"
          />
          <path
            d="m65 132 221 128 260-128"
            stroke="var(--hero-line)"
            strokeDasharray="4 7"
          />
        </Art>
        <div className={s.monitoringPins}>
          {rows.slice(0, 4).map((row, i) => (
            <button
              type="button"
              key={row.id}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <span />
              <b>{row.id}</b>
            </button>
          ))}
        </div>
        <div className={s.monitorReadout}>
          <Label>{h("recordedReadings")}</Label>
          <strong>{latest ? number(latest.value) : "—"}</strong>
          <small>{r?.id ?? "—"}</small>
        </div>
        <Caption>{t("copy.calibrationNote")}</Caption>
      </figure>
      <div className={s.environmentCopy}>
        <Intro slug="environment-calibration" />
        <Lead slug="environment-calibration" />
        <Actions />
      </div>
      <div className={s.environmentRail}>
        <Label>{h("calibration")}</Label>
        <b>{r ? date(String(r.fields.date)) : "—"}</b>
        {r && <Phase value={r.phase} />}
      </div>
    </Frame>
  );
}
export function TrainingHero() {
  const { h, t, rows, number } = useHero("validation-training");
  return (
    <Frame slug="validation-training" className={s.readinessMatrix}>
      <figure className={s.readinessBoard}>
        <div className={s.readinessMast}>
          <ClipboardCheck size={24} aria-hidden="true" />
          <Label>{h("readiness")}</Label>
        </div>
        <div
          className={s.readinessScroll}
          role="region"
          tabIndex={0}
          aria-label={h("readiness")}
        >
          <table>
            <thead>
              <tr>
                <th>{t("field.staff")}</th>
                {["protocol", "evidence", "competency"].map((key) => (
                  <th key={key}>{t(`check.${key}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 4).map((r) => (
                <tr key={r.id}>
                  <th scope="row">
                    <strong>{r.fields.staff}</strong>
                    <small>{r.id}</small>
                  </th>
                  {["protocol", "evidence", "competency"].map((key) => (
                    <td key={key}>
                      <span
                        className={s.competencyMark}
                        data-complete={r.checks.includes(key)}
                      >
                        {r.checks.includes(key) ? (
                          <Check size={15} aria-label={t("ui.complete")} />
                        ) : (
                          <span aria-label={t("ui.pending")}>—</span>
                        )}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={s.readinessFooter}>
          <Label>{h("review")}</Label>
          <b>
            {number(rows.filter((r) => r.phase === "approved").length)} /{" "}
            {number(rows.length)}
          </b>
        </div>
        <Caption>{t("copy.trainingNote")}</Caption>
      </figure>
      <div className={s.trainingCopy}>
        <Intro slug="validation-training" />
        <Lead slug="validation-training" />
        <Actions />
      </div>
    </Frame>
  );
}
