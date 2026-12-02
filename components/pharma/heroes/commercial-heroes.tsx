"use client";
import { useState } from "react";
import {
  ArrowRight,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Stamp,
} from "lucide-react";
import { balance, incentive } from "../model";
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
  Carton,
  useHero,
  s,
} from "./parts";
export function NarcoticsHero() {
  const { h, t, state, number } = useHero("narcotics");
  return (
    <Frame slug="narcotics" className={s.controlledRegister}>
      <div className={s.registerTitle}>
        <Intro slug="narcotics" />
        <div className={s.registerAuthorization}>
          <LockKeyhole size={20} aria-hidden="true" />
          <span>{h("authorization")}</span>
        </div>
      </div>
      <figure className={s.controlledLedger}>
        <div className={s.cabinetIllustration}>
          <Art label={h("pages.narcotics.visual")} viewBox="0 0 240 230">
            <path
              d="m35 35 100-22 69 25v166l-100 14-69-26Z"
              fill="var(--hero-tint)"
              stroke="var(--hero-line)"
            />
            <path
              d="M35 35 104 62l100-24M104 62v156"
              stroke="var(--hero-line)"
            />
            <path
              d="M117 81 189 65v111l-72 12Z"
              fill="var(--hero-paper)"
              stroke="var(--hero-line)"
            />
            <circle
              cx="153"
              cy="126"
              r="20"
              fill="var(--hero-tint)"
              stroke="var(--hero-blue)"
            />
            <path d="M153 113v26m-13-13h26" stroke="var(--hero-blue)" />
            <path
              d="M43 57v116l48 18V76Z"
              fill="var(--hero-glass)"
              stroke="var(--hero-line)"
            />
          </Art>
        </div>
        <div className={s.controlledBalance}>
          <Label>{h("controlledBalance")}</Label>
          <strong>{number(balance(state))}</strong>
          <span>{t("ui.units")}</span>
        </div>
        <div className={s.movementSummary}>
          <Label>{h("movement")}</Label>
          <strong>{number(state.movements.length)}</strong>
          <div>
            <span>{t("ui.receipt")}</span>
            <ArrowRight size={15} aria-hidden="true" />
            <span>{t("ui.issue")}</span>
          </div>
        </div>
        <Caption>{t("copy.controlledNote")}</Caption>
      </figure>
      <div className={s.registerFooter}>
        <Lead slug="narcotics" />
        <Actions />
      </div>
    </Frame>
  );
}
export function SafetyHero() {
  const { h, t, record } = useHero("pharmacovigilance-export");
  return (
    <Frame slug="pharmacovigilance-export" className={s.safetyDiptych}>
      <Intro slug="pharmacovigilance-export" />
      <div className={s.safetyPanels}>
        <figure className={s.safetyCase}>
          <div className={s.safetyTab}>
            <ShieldCheck size={20} aria-hidden="true" />
            <Label>{h("safety")}</Label>
          </div>
          <div className={s.safetyEnvelope} aria-hidden="true">
            <i />
            <span />
          </div>
          <strong>{record?.id ?? "—"}</strong>
          {record && <Phase value={record.phase} />}
          <Caption>{h("internalOnly")}</Caption>
        </figure>
        <figure className={s.exportWorld}>
          <Label>{h("export")}</Label>
          <Art
            label={h("pages.pharmacovigilance-export.visual")}
            viewBox="0 0 430 240"
          >
            <ellipse
              cx="215"
              cy="110"
              rx="125"
              ry="90"
              stroke="var(--hero-line)"
            />
            <ellipse
              cx="215"
              cy="110"
              rx="70"
              ry="90"
              stroke="var(--hero-line)"
            />
            <path
              d="M90 110h250M215 20v180M106 67q110 40 218 0M106 154q110-40 218 0"
              stroke="var(--hero-line)"
            />
            <path
              className={s.draw}
              d="M100 146Q190-14 326 66"
              stroke="var(--hero-blue)"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <circle cx="100" cy="146" r="6" fill="var(--hero-blue)" />
            <circle
              cx="326"
              cy="66"
              r="6"
              fill="var(--hero-paper)"
              stroke="var(--hero-blue)"
              strokeWidth="2"
            />
          </Art>
          <div className={s.exportMarket}>
            <span>{t("field.market")}</span>
            <strong>{record?.fields.market ?? "—"}</strong>
          </div>
          <Caption />
        </figure>
      </div>
      <div className={s.safetyFooter}>
        <Lead slug="pharmacovigilance-export" />
        <Actions />
      </div>
    </Frame>
  );
}
export function FieldHero() {
  const { h, t, rows, number } = useHero("field-force");
  const [index, setIndex] = useState(0);
  const active = rows[index] ?? rows[0];
  return (
    <Frame slug="field-force" className={s.territoryLandscape}>
      <figure className={s.territoryMap}>
        <Art label={h("pages.field-force.visual")} viewBox="0 0 1000 280">
          <path
            d="M15 190 70 86l145 11L300 30l172 40 85-40 138 55 127-11 118 101-80 68-150-29-135 46-145-42-130 22-95-67-119 46Z"
            fill="var(--hero-tint)"
            stroke="var(--hero-line)"
          />
          <path
            d="m70 86 149 101 81-157m-85 67 165 121m92-148-92 148m177-188 18 230M695 85l15 129m112-140 38 169"
            stroke="var(--hero-line)"
          />
          <path
            className={s.draw}
            d="M165 143C287 243 361 7 490 122s189-78 331 22"
            stroke="var(--hero-blue)"
            strokeWidth="2"
            strokeDasharray="5 6"
          />
        </Art>
        <div className={s.territoryPins}>
          {rows.slice(0, 4).map((r, i) => (
            <button
              type="button"
              key={r.id}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <MapPin size={18} aria-hidden="true" />
              <b>{r.fields.territory}</b>
            </button>
          ))}
        </div>
        <div className={s.territoryPassport}>
          <Label>{h("visits")}</Label>
          <strong>
            {active ? number(Number(active.fields.quantity)) : "—"}
          </strong>
          <span>{active?.id ?? "—"}</span>
          {active && (
            <b>{t(`fieldStage.stage${Number(active.fields.stage)}`)}</b>
          )}
        </div>
        <Caption>{h("manualPlan")}</Caption>
      </figure>
      <div className={s.territoryHeadline}>
        <Intro slug="field-force" />
        <div>
          <Lead slug="field-force" />
          <Actions />
        </div>
      </div>
    </Frame>
  );
}
export function SamplesHero() {
  const { h, t, rows, number } = useHero("samples-promotion");
  const allocated = rows
    .filter((r) => r.phase === "approved")
    .reduce((sum, r) => sum + Number(r.fields.quantity), 0);
  return (
    <Frame slug="samples-promotion" className={s.samplesJourney}>
      <div className={s.samplesTitle}>
        <Intro slug="samples-promotion" />
        <Lead slug="samples-promotion" />
      </div>
      <figure className={s.samplesPack}>
        <Art label={h("pages.samples-promotion.visual")} viewBox="0 0 720 310">
          <ellipse
            cx="340"
            cy="230"
            rx="215"
            ry="52"
            stroke="var(--hero-line)"
            strokeDasharray="4 6"
          />
          <path
            d="M67 190Q112 57 289 60m126 14q173 26 226 117"
            stroke="var(--hero-blue)"
            strokeOpacity=".4"
          />
          <g transform="translate(200 50) scale(1.2)">
            <Carton />
          </g>
          <g transform="translate(390 96) scale(.65)">
            <Carton />
          </g>
          <circle
            cx="68"
            cy="190"
            r="7"
            fill="var(--hero-paper)"
            stroke="var(--hero-blue)"
          />
          <circle
            cx="640"
            cy="190"
            r="7"
            fill="var(--hero-paper)"
            stroke="var(--hero-blue)"
          />
        </Art>
        <div className={s.sampleAllocation}>
          <Label>{h("allocation")}</Label>
          <strong>{number(allocated)}</strong>
          <span>{t("ui.units")}</span>
        </div>
        <div className={s.sampleAvailable}>
          <Label>{h("available")}</Label>
          <strong>{number(100 - allocated)}</strong>
          <span>{t("ui.units")}</span>
        </div>
        <div className={s.sampleRepresentatives}>
          {rows.slice(0, 3).map((r) => (
            <span key={r.id}>
              <b>{r.fields.representative}</b>
              <small>{r.id}</small>
            </span>
          ))}
        </div>
        <Caption>{t("copy.samplesNote")}</Caption>
      </figure>
      <Actions />
    </Frame>
  );
}
export function TendersHero() {
  const { h, t, record, number, currency } = useHero("tenders-targets");
  const stage = Number(record?.fields.stage ?? 0);
  return (
    <Frame slug="tenders-targets" className={s.tenderPipeline}>
      <div className={s.tenderMast}>
        <Label>{h("commercialPipeline")}</Label>
        <span>{record?.id ?? "—"}</span>
      </div>
      <figure className={s.tenderRibbon}>
        <ol>
          {[0, 1, 2, 3].map((i) => (
            <li key={i} data-active={i <= stage}>
              <span>{number(i + 1)}</span>
              <b>{t(`tenderStage.stage${i}`)}</b>
              <ArrowRight size={19} aria-hidden="true" />
            </li>
          ))}
        </ol>
        <div className={s.tenderValue}>
          <Label>{h("tenderValue")}</Label>
          <strong>
            <small>{currency}</small>
            {record ? number(Number(record.fields.value)) : "—"}
          </strong>
          {record && <Phase value={record.phase} />}
        </div>
        <Caption />
      </figure>
      <div className={s.tenderEditorial}>
        <Intro slug="tenders-targets" />
        <div>
          <Lead slug="tenders-targets" />
          <Actions />
        </div>
      </div>
    </Frame>
  );
}
export function IncentivesHero() {
  const { h, t, rows, record, number, currency } = useHero("market-incentives");
  const [index, setIndex] = useState(0);
  const r = rows[index] ?? record;
  const value = r
    ? incentive(
        Number(r.fields.target),
        Number(r.fields.actual),
        Number(r.fields.rate),
        Number(r.fields.cap),
      )
    : null;
  return (
    <Frame slug="market-incentives" className={s.incentiveEditorial}>
      <div className={s.incentiveLead}>
        <Intro slug="market-incentives" />
        <Lead slug="market-incentives" />
      </div>
      <figure className={s.incentiveEquation}>
        <div className={s.incentiveResult}>
          <Label>{h("incentive")}</Label>
          <strong>{value === null ? "—" : number(value)}</strong>
          <span>{currency}</span>
          <div className={s.scenarioSelectors}>
            {rows.map((row, i) => (
              <button
                key={row.id}
                type="button"
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                {row.id}
              </button>
            ))}
          </div>
        </div>
        <dl className={s.incentiveInputs}>
          {["target", "actual", "cap"].map((key) => (
            <div key={key}>
              <dt>{t(`field.${key}`)}</dt>
              <dd>{r ? number(Number(r.fields[key])) : "—"}</dd>
            </div>
          ))}
        </dl>
        <Caption>{t("copy.incentiveNote")}</Caption>
      </figure>
      <div className={s.incentiveFooter}>
        <p>{t("copy.incentiveFormula")}</p>
        <Actions />
      </div>
    </Frame>
  );
}
export function AuditHero() {
  const { h, t, state, number, timestamp } = useHero("signatures-audit-trail");
  const latest = state.audit.at(-1);
  return (
    <Frame slug="signatures-audit-trail" className={s.auditEvidence}>
      <div className={s.auditStatement}>
        <Intro slug="signatures-audit-trail" />
        <Lead slug="signatures-audit-trail" />
        <Actions />
      </div>
      <figure className={s.auditDocuments}>
        <div className={s.auditBackSheet} aria-hidden="true" />
        <Sheet className={s.auditFrontSheet}>
          <div className={s.auditSeal}>
            <Stamp size={27} aria-hidden="true" />
            <Label>{h("reviewEvidenceLabel")}</Label>
          </div>
          <strong>{latest?.recordId ?? "—"}</strong>
          <div className={s.auditVersionRow}>
            <span>{h("before")}</span>
            <ArrowRight size={18} aria-hidden="true" />
            <span>{h("after")}</span>
          </div>
          <div className={s.reviewStroke} aria-hidden="true">
            <svg viewBox="0 0 200 36" fill="none">
              <path
                d="M4 26c14-24 10 22 28-6s4 16 23-3 17 8 30 0 17 6 31-4 26 12 38 4 21-3 40-2"
                stroke="var(--hero-blue)"
                strokeWidth="1.6"
              />
            </svg>
          </div>
          <small>{latest ? timestamp(latest.at) : t("ui.empty")}</small>
          <div className={s.auditEventCount}>
            <b>{number(state.audit.length)}</b>
            <span>{h("sessionAudit")}</span>
          </div>
        </Sheet>
        <Caption>{h("noSignature")}</Caption>
      </figure>
      <div className={s.auditEventRail}>
        <Label>{h("versionHistory")}</Label>
        {state.audit.slice(-3).map((e) => (
          <span key={e.sequence}>
            <i aria-hidden="true" />
            {e.recordId} · {t(`action.${e.action}`)}
          </span>
        ))}
      </div>
    </Frame>
  );
}
export function SettingsHero() {
  const { h, state, date, number, index } = useHero("pharma-settings");
  return (
    <Frame slug="pharma-settings" className={s.configurationHero}>
      <div className={s.configurationTitle}>
        <Label>{h("sessionScope")}</Label>
        <Intro slug="pharma-settings" />
        <Lead slug="pharma-settings" />
        <Actions />
      </div>
      <figure className={s.configurationArchitecture}>
        <div className={s.configurationCore}>
          <SlidersHorizontal size={28} aria-hidden="true" />
          <strong>AdonERP</strong>
          <Label>{h("configuration")}</Label>
        </div>
        <div className={s.configurationRails}>
          {[
            ["planningDate", date(state.settings.referenceDate)],
            [
              "reviewWindow",
              number(state.settings.reviewDays) + " " + h("days"),
            ],
            [
              "retentionWindow",
              number(state.settings.retentionDays) + " " + h("days"),
            ],
          ].map(([label, value], i) => (
            <div key={label}>
              <span>{index(i + 1)}</span>
              <div>
                <Label>{h(label)}</Label>
                <b>{value}</b>
              </div>
            </div>
          ))}
        </div>
        <Caption />
      </figure>
    </Frame>
  );
}
