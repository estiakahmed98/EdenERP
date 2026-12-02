"use client";
import {
  Check,
  FileCheck2,
  ShieldCheck,
  UserRound,
  ScanLine,
} from "lucide-react";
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
  Carton,
  Machine,
  useHero,
  s,
} from "./parts";
export function LicencesHero() {
  const { h, t, rows, record, date } = useHero("licences-supervisors");
  return (
    <Frame slug="licences-supervisors" className={s.licences}>
      <figure className={s.documentArchitecture}>
        <div className={s.paperBack} aria-hidden="true" />
        <Sheet className={s.licencePaper}>
          <div className={s.paperMast}>
            <FileCheck2 size={24} aria-hidden="true" />
            <Label>{h("internalReview")}</Label>
          </div>
          <h2>{t("pages.licences-supervisors.title")}</h2>
          <div className={s.documentRules} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <strong>{record?.id ?? "—"}</strong>
          {record && <Phase value={record.phase} />}
          <div className={s.documentValidity}>
            <Label>{h("validUntil")}</Label>
            <b>{record ? date(String(record.fields.date)) : "—"}</b>
          </div>
        </Sheet>
        <aside className={s.supervisorSlip}>
          <UserRound size={22} aria-hidden="true" />
          <span>
            <Label>{h("responsibility")}</Label>
            <b>{record?.fields.supervisor ?? "—"}</b>
          </span>
        </aside>
        <Caption />
      </figure>
      <div className={s.licenceEditorial}>
        <Intro slug="licences-supervisors" />
        <Lead slug="licences-supervisors" />
        <Actions />
        <div className={s.validityRail}>
          {rows.map((r) => (
            <div key={r.id}>
              <small>{r.id}</small>
              <b>{date(String(r.fields.date))}</b>
              <Phase value={r.phase} />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}
export function RegistrationsHero() {
  const { h, t, record, index } = useHero("registrations");
  const stages = [
    ["identity", "identity"],
    ["market", "market"],
    ["documents", "evidence"],
  ] as const;
  return (
    <Frame slug="registrations" className={s.registrationJourney}>
      <Intro slug="registrations" />
      <div className={s.dossierJourney}>
        <span className={s.dossierOrigin}>
          <FileCheck2 size={32} aria-hidden="true" />
          <b>{record?.id ?? "—"}</b>
          <Label>{h("productDossier")}</Label>
        </span>
        <ol>
          {stages.map(([check, label], i) => (
            <li key={check}>
              <span className={s.documentIndex}>
                {index(i + 1)}
              </span>
              <div className={s.dossierLeaf}>
                <Label>{h(label)}</Label>
                <strong>{t(`check.${check}`)}</strong>
                <span>
                  {t(
                    record?.checks.includes(check)
                      ? "ui.complete"
                      : "ui.pending",
                  )}
                </span>
              </div>
            </li>
          ))}
        </ol>
        <div className={s.registrationEnd}>
          <ShieldCheck size={25} aria-hidden="true" />
          <Label>{h("internalReview")}</Label>
          {record && <Phase value={record.phase} />}
        </div>
      </div>
      <div className={s.registrationFooter}>
        <Lead slug="registrations" />
        <Actions />
      </div>
      <p className={s.microNote}>{t("copy.registrationNote")}</p>
    </Frame>
  );
}
export function SourcesHero() {
  const { h, rows, record } = useHero("approved-sources");
  return (
    <Frame slug="approved-sources" className={s.sourceUniverse}>
      <div className={s.sourceHeader}>
        <Intro slug="approved-sources" />
        <Lead slug="approved-sources" />
      </div>
      <figure className={s.sourceNetwork}>
        <div className={s.sourceMast}>
          <span className={s.networkPulse} aria-hidden="true" />
          <Label>{h("qualification")}</Label>
          <strong>{record?.fields.material ?? "—"}</strong>
          <small>{h("source")}</small>
        </div>
        <div className={s.sourceBranches}>
          {rows.slice(0, 4).map((r) => (
            <div key={r.id}>
              <span className={s.branchPin} aria-hidden="true" />
              <Sheet>
                <Label>{h("source")}</Label>
                <b>{r.fields.supplier}</b>
                <small>{r.id}</small>
                <Phase value={r.phase} />
              </Sheet>
            </div>
          ))}
        </div>
        <Caption />
      </figure>
      <Actions />
    </Frame>
  );
}
export function SpecificationsHero() {
  const { h, t, record, number } = useHero("specifications");
  const lower = Number(record?.fields.lower ?? 0),
    upper = Number(record?.fields.upper ?? 0);
  return (
    <Frame slug="specifications" className={s.precision}>
      <figure className={s.precisionInstrument}>
        <div className={s.instrumentRim}>
          <Label>{h("testParameters")}</Label>
          <div className={s.specWindow}>
            <span>{number(lower)}</span>
            <i aria-hidden="true" />
            <span>{number(upper)}</span>
          </div>
          <p>{h("acceptanceRange")}</p>
          <span className={s.specUnit}>{record?.fields.unit ?? "—"}</span>
        </div>
        <div className={s.instrumentFeet} aria-hidden="true" />
        <div className={s.precisionTicks} aria-hidden="true">
          {Array.from({ length: 31 }, (_, i) => (
            <i key={i} style={{ height: i % 5 === 0 ? 25 : 12 }} />
          ))}
        </div>
        <Caption>{t("copy.limitsNote")}</Caption>
      </figure>
      <div className={s.precisionCopy}>
        <Intro slug="specifications" />
        <Lead slug="specifications" />
        <Actions />
        <div className={s.specReference}>
          <ScanLine size={18} aria-hidden="true" />
          <span>{record?.id ?? "—"}</span>
          {record && <Phase value={record.phase} />}
        </div>
      </div>
    </Frame>
  );
}
export function RetainedHero() {
  const { h, t, rows, date } = useHero("retained-samples");
  return (
    <Frame slug="retained-samples" className={s.archive}>
      <div className={s.archiveHeading}>
        <Intro slug="retained-samples" />
        <div className={s.archiveIndex}>
          <Label>{h("sampleArchive")}</Label>
          <span aria-hidden="true">R / S</span>
        </div>
      </div>
      <figure className={s.archiveCabinet}>
        <div className={s.cabinetRail}>
          <Label>{h("custody")}</Label>
          <span>{h("sampleArchive")}</span>
        </div>
        <div className={s.archiveShelves}>
          {rows.slice(0, 4).map((r) => (
            <article key={r.id}>
              <Art label={r.id} viewBox="0 0 140 170">
                <Vial x={37} y={8} />
              </Art>
              <div>
                <strong>{r.id}</strong>
                <small>{date(String(r.fields.date))}</small>
                <span>
                  {t(r.fields.checkedOut ? "ui.checkedOut" : "ui.onShelf")}
                </span>
              </div>
            </article>
          ))}
        </div>
        <Caption />
      </figure>
      <div className={s.archiveFooter}>
        <Lead slug="retained-samples" />
        <Actions />
      </div>
    </Frame>
  );
}
export function FormulasHero() {
  const { h, t, record, number } = useHero("master-formulas");
  const a = Number(record?.fields.componentA ?? 0),
    b = Number(record?.fields.componentB ?? 0);
  return (
    <Frame slug="master-formulas" className={s.formulaBlueprint}>
      <div className={s.formulaComponents}>
        <Label>{h("proportions")}</Label>
        {[
          ["componentA", a],
          ["componentB", b],
        ].map(([key, v]) => (
          <div key={key}>
            <span>{t(`field.${key}`)}</span>
            <strong>
              {number(Number(v))}
              <small>%</small>
            </strong>
            <i style={{ width: `${Number(v)}%` }} />
          </div>
        ))}
        <small>{record?.id ?? "—"}</small>
      </div>
      <div className={s.formulaStatement}>
        <Intro slug="master-formulas" />
        <Lead slug="master-formulas" />
        <Actions />
      </div>
      <figure className={s.formulaExploded}>
        <Art label={h("pages.master-formulas.visual")} viewBox="0 0 280 310">
          <path
            d="m30 90 110-52 110 52-110 53Z"
            fill="var(--hero-tint)"
            stroke="var(--hero-line)"
          />
          <path
            d="m30 143 110-52 110 52-110 53Z"
            fill="var(--hero-glass)"
            stroke="var(--hero-line)"
          />
          <path
            d="m30 196 110-52 110 52-110 53Z"
            fill="var(--hero-paper)"
            stroke="var(--hero-blue)"
          />
          <path
            d="m30 196v21l110 52 110-52v-21"
            fill="var(--hero-tint)"
            stroke="var(--hero-line)"
          />
          <path
            d="M140 13v262"
            stroke="var(--hero-line)"
            strokeDasharray="4 7"
          />
          <g transform="translate(102 14) rotate(25 40 30)">
            <rect
              width="76"
              height="30"
              rx="15"
              fill="var(--hero-paper)"
              stroke="var(--hero-blue)"
            />
            <path d="M38 0v30" stroke="var(--hero-blue)" />
            <path d="M38 1h23a14 14 0 0 1 0 28H38Z" fill="var(--hero-tint)" />
          </g>
          <circle cx="93" cy="122" r="9" fill="var(--hero-blue)" opacity=".6" />
          <circle
            cx="172"
            cy="142"
            r="6"
            fill="var(--hero-blue)"
            opacity=".3"
          />
        </Art>
        <Caption>{t("copy.formulaNote")}</Caption>
      </figure>
    </Frame>
  );
}
export function PackagingHero() {
  const { h, t, record, index } = useHero("packaging-instructions");
  return (
    <Frame slug="packaging-instructions" className={s.packagingJourney}>
      <div className={s.packagingMargin}>
        <Label>{h("packaging")}</Label>
        <span aria-hidden="true">{index(1)}—{index(3)}</span>
      </div>
      <div className={s.packagingMain}>
        <Intro slug="packaging-instructions" />
        <figure className={s.packagingConveyor}>
          <Art
            label={h("pages.packaging-instructions.visual")}
            viewBox="0 0 850 250"
          >
            <path d="M15 209h810M15 219h810" stroke="var(--hero-line)" />
            {Array.from({ length: 25 }, (_, i) => (
              <circle
                key={i}
                cx={30 + i * 32}
                cy={214}
                r="5"
                fill="var(--hero-paper)"
                stroke="var(--hero-line)"
              />
            ))}
            <g transform="translate(44 53) rotate(-9 70 60)">
              <rect
                width="140"
                height="133"
                rx="10"
                fill="var(--hero-tint)"
                stroke="var(--hero-line)"
              />
              {[0, 1, 2].flatMap((i) =>
                [0, 1].map((j) => (
                  <rect
                    key={`${i}-${j}`}
                    x={18 + j * 64}
                    y={12 + i * 41}
                    width="38"
                    height="26"
                    rx="13"
                    fill="var(--hero-paper)"
                    stroke="var(--hero-line)"
                  />
                )),
              )}
            </g>
            <Carton x={310} y={35} />
            <g transform="translate(623 45)">
              <rect
                width="145"
                height="130"
                rx="5"
                fill="var(--hero-paper)"
                stroke="var(--hero-line)"
              />
              <path
                d="M20 30h105M20 40h80M20 76h105m-105 9h105m-105 9h105"
                stroke="var(--hero-line)"
              />
              <path d="M20 55h50" stroke="var(--hero-blue)" strokeWidth="8" />
            </g>
            <path
              className={s.draw}
              d="M205 110h60m250 0h65"
              stroke="var(--hero-blue)"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
          </Art>
          <div className={s.packagingCheckpoints}>
            {["lineClear", "labels", "reconciliation"].map((key) => (
              <div key={key}>
                <span>
                  {record?.checks.includes(key) ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <span className={s.checkEmpty} aria-hidden="true" />
                  )}
                </span>
                <b>{t(`check.${key}`)}</b>
              </div>
            ))}
          </div>
          <Caption />
        </figure>
        <div className={s.packagingFooter}>
          <Lead slug="packaging-instructions" />
          <Actions />
        </div>
      </div>
    </Frame>
  );
}
export function EquipmentHero() {
  const { h, t, record, date } = useHero("equipment-cleaning");
  return (
    <Frame slug="equipment-cleaning" className={s.equipmentBlueprint}>
      <div className={s.equipmentTop}>
        <Label>{h("equipment")}</Label>
        <span>{record?.id ?? "—"}</span>
      </div>
      <figure className={s.equipmentDrawing}>
        <Art label={h("pages.equipment-cleaning.visual")} viewBox="0 0 790 270">
          <path
            d="M40 225h710M395 15v235M90 65h605"
            stroke="var(--hero-line)"
            strokeDasharray="3 6"
          />
          <Machine x={300} y={37} />
          <path
            d="M334 155H140v-44M460 117h167v60M323 214H210v25"
            stroke="var(--hero-blue)"
            strokeWidth="1.5"
          />
          <circle cx="334" cy="155" r="4" fill="var(--hero-blue)" />
          <circle cx="460" cy="117" r="4" fill="var(--hero-blue)" />
          <circle cx="323" cy="214" r="4" fill="var(--hero-blue)" />
        </Art>
        <div className={s.equipmentCallout}>
          <ShieldCheck size={21} aria-hidden="true" />
          <Label>{h("cleaning")}</Label>
          <strong>
            {t(record?.fields.clean ? "ui.clean" : "ui.needsCleaning")}
          </strong>
        </div>
        <div className={s.calibrationCallout}>
          <Label>{h("validUntil")}</Label>
          <strong>{record ? date(String(record.fields.date)) : "—"}</strong>
          {record && <Phase value={record.phase} />}
        </div>
        <Caption />
      </figure>
      <div className={s.equipmentFooter}>
        <Intro slug="equipment-cleaning" />
        <div>
          <Lead slug="equipment-cleaning" />
          <Actions />
        </div>
      </div>
    </Frame>
  );
}
