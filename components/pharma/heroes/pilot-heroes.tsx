"use client";
import { useState } from "react";
import { ArrowRight, Check, ClipboardCheck, FlaskConical } from "lucide-react";
import {
  Actions,
  Art,
  Caption,
  Frame,
  Intro,
  Lead,
  Label,
  Phase,
  Sheet,
  Vial,
  Machine,
  useHero,
  s,
} from "./parts";
export function SitesHero() {
  const { h, t, rows, number } = useHero("sites-lines");
  const [zone, setZone] = useState(0);
  const active = rows[zone] ?? rows[0];
  return (
    <Frame slug="sites-lines" className={s.factory}>
      <div className={s.factoryTop}>
        <Intro slug="sites-lines" />
        <div>
          <Lead slug="sites-lines" />
          <Actions />
        </div>
      </div>
      <figure className={s.factoryScene}>
        <Art label={h("pages.sites-lines.visual")} viewBox="0 0 1060 330">
          <path
            d="m35 197 497-183 491 183-497 125Z"
            fill="var(--hero-tint)"
            stroke="var(--hero-line)"
          />
          <g className={s.draw}>
            <path
              d="m140 205 395-139 371 139M330 250l389-142M530 295l394-148"
              stroke="var(--hero-blue)"
              strokeDasharray="5 7"
              opacity=".4"
            />
          </g>
          {[220, 415, 610].map((x, i) => (
            <g key={x} transform={`translate(${x} ${110 - i * 28})`}>
              <path
                d="m0 35 106-37 145 59-108 40Z"
                fill="var(--hero-paper)"
                stroke="var(--hero-line)"
              />
              <path
                d="M0 35v58l143 60V97Z"
                fill="var(--hero-glass)"
                stroke="var(--hero-line)"
              />
              <path
                d="M143 97v56l108-39V57Z"
                fill="var(--hero-tint)"
                stroke="var(--hero-line)"
              />
              <path
                d="m14 65 26 11m12 5 26 11m12 5 26 11"
                stroke="var(--hero-blue)"
                strokeWidth="7"
              />
              <g transform="translate(35 3) scale(.45)">
                <Machine />
              </g>
            </g>
          ))}
          <path
            d="m150 215-65 26 65 27m756-88 70 29-80 30"
            stroke="var(--hero-blue)"
            strokeWidth="2"
          />
        </Art>
        <div className={s.zoneDock}>
          {rows.map((r, i) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={zone === i}
              onClick={() => setZone(i)}
            >
              <span className={s.zoneNumber}>{number(i + 1)}</span>
              <span>
                <b>{r.name}</b>
                <small>{r.fields.area}</small>
              </span>
              <Phase value={r.phase} />
            </button>
          ))}
        </div>
        <div className={s.factoryReadout}>
          <Label>{h("capacity")}</Label>
          <strong>
            {active ? number(Number(active.fields.quantity)) : "—"}
          </strong>
          <span>{t("ui.units")}</span>
        </div>
        <Caption />
      </figure>
    </Frame>
  );
}
export function QuarantineHero() {
  const { h, rows, record } = useHero("quarantine-release");
  const [focus, setFocus] = useState(0);
  const r = rows[focus] ?? record;
  return (
    <Frame slug="quarantine-release" className={s.qualityGate}>
      <div className={s.gateHeading}>
        <Intro slug="quarantine-release" />
        <Actions />
      </div>
      <figure className={s.gateScene}>
        <div className={s.gateQueue}>
          <Label>{h("materialIntake")}</Label>
          {rows.map((lot, i) => (
            <button
              type="button"
              key={lot.id}
              aria-pressed={i === focus}
              onClick={() => setFocus(i)}
            >
              <FlaskConical size={20} aria-hidden="true" />
              <b>{lot.id}</b>
              <Phase value={lot.phase} />
            </button>
          ))}
        </div>
        <div className={s.gateInstrument}>
          <Art
            label={h("pages.quarantine-release.visual")}
            viewBox="0 0 440 280"
          >
            <path
              d="M20 225h400M40 215V60m360 155V60"
              stroke="var(--hero-line)"
            />
            <path
              d="M80 210h280V59c0-21-280-21-280 0Z"
              stroke="var(--hero-blue)"
              strokeWidth="2"
              fill="var(--hero-glass)"
            />
            <path
              d="M120 215V60m200 155V60M80 90h280"
              stroke="var(--hero-line)"
            />
            <Vial x={145} y={70} scale={0.9} />
            <Vial x={225} y={70} scale={0.9} />
            <path
              className={s.scan}
              d="M96 129h248"
              stroke="var(--hero-blue)"
              strokeWidth="2"
            />
            <path
              d="M174 244h90"
              stroke="var(--hero-line)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </Art>
          <span>{h("reviewEvidence")}</span>
        </div>
        <Sheet className={s.releaseDecision}>
          <ClipboardCheck size={29} aria-hidden="true" />
          <Label>{h("releaseDecision")}</Label>
          <strong>{r?.id ?? "—"}</strong>
          {r && <Phase value={r.phase} />}
          <p>{h("releaseRule")}</p>
        </Sheet>
        <Caption>{h("pages.quarantine-release.note")}</Caption>
      </figure>
      <div className={s.gateLead}>
        <Lead slug="quarantine-release" />
        <span>
          {h("reviewBeforeRelease")}
          <ArrowRight size={18} aria-hidden="true" />
        </span>
      </div>
    </Frame>
  );
}
export function BatchHero() {
  const { h, t, rows, record, number } = useHero("batch-records");
  const [selected, setSelected] = useState(0);
  const r = rows[selected] ?? record;
  const stage = Number(r?.fields.stage ?? 0);
  return (
    <Frame slug="batch-records" className={s.batchTraveler}>
      <div className={s.travelerHeading}>
        <Label>{h("digitalTraveler")}</Label>
        <Intro slug="batch-records" />
      </div>
      <figure className={s.travelerPaper}>
        <div className={s.travelerSpine}>
          <span>{h("batchIdentity")}</span>
          <div className={s.barcode} aria-hidden="true" />
          <strong>{r?.id ?? "—"}</strong>
          {r && <Phase value={r.phase} />}
        </div>
        <div className={s.travelerBody}>
          <div className={s.travelerMeta}>
            <Label>{h("recordedStages")}</Label>
            <div>
              {rows.map((row, i) => (
                <button
                  type="button"
                  aria-pressed={selected === i}
                  key={row.id}
                  onClick={() => setSelected(i)}
                >
                  {row.id}
                </button>
              ))}
            </div>
          </div>
          <ol className={s.batchSteps}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <li key={i} data-active={i <= stage}>
                <span>
                  {i < stage ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    number(i + 1)
                  )}
                </span>
                <b>{t(`batch.stage${i}`)}</b>
              </li>
            ))}
          </ol>
          <div className={s.travelerFoot}>
            <span>{h("linkedEvidence")}</span>
            <strong>
              {number(r?.related.length ?? 0)}
              <small>{t("ui.linkedRecords")}</small>
            </strong>
            <span>{h("pages.batch-records.note")}</span>
          </div>
        </div>
        <Caption />
      </figure>
      <div className={s.travelerBottom}>
        <Lead slug="batch-records" />
        <Actions />
      </div>
    </Frame>
  );
}
