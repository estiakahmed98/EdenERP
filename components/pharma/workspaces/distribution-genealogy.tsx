"use client";
import {
  usePharma,
  useRecords,
  Panel,
  Picker,
  RecordTools,
  ReviewActions,
  Details,
  RecordTable,
  Note,
  css,
} from "../ui";
import { available, isRecalled } from "../model";
import { pharmaRecordHref } from "../registry";
import { Beaker, Package, Truck } from "lucide-react";
import { Link } from "@/i18n/navigation";
export default function Genealogy() {
  const { t, state, number } = usePharma();
  const { rows, record, select } = useRecords("distribution-genealogy");
  if (!record) return null;
  const batch = state.records.find(
    (r) => record.related.includes(r.id) && r.kind === "batch-records",
  );
  const lots = batch
    ? batch.related
        .map((id) => state.records.find((r) => r.id === id))
        .filter((r) => r?.kind === "quarantine-release")
    : [];
  return (
    <>
      <RecordTools
        kind="distribution-genealogy"
        record={record}
        onSelect={select}
      />
      <Panel title={t("copy.genealogyTree")}>
        <Picker rows={rows} record={record} select={select} />
        {batch ? (
          <div className={css.tree}>
            <div>
              <Beaker size={25} aria-hidden="true" />
              <p>{t("copy.materialOrigin")}</p>
              {lots.map(
                (r) =>
                  r && (
                    <Link key={r.id} href={pharmaRecordHref(r.kind, r.id)}>
                      {r.id}
                    </Link>
                  ),
              )}
            </div>
            <div>
              <Package size={28} aria-hidden="true" />
              <p>{batch.id}</p>
              <span className={css.badge}>{t("phase." + batch.phase)}</span>
              <p>
                {number(available(state, batch))} {t("ui.available")}
              </p>
            </div>
            <div>
              <Truck size={26} aria-hidden="true" />
              <p>{record.fields.customer}</p>
              <p>
                {number(Number(record.fields.quantity))} {t("ui.units")}
              </p>
              {isRecalled(state, batch.id) && <b>{t("ui.recallHold")}</b>}
            </div>
          </div>
        ) : (
          <Note>{t("copy.linkBatch")}</Note>
        )}
        <ReviewActions record={record} />
        <Details record={record} />
      </Panel>
      <RecordTable kind="distribution-genealogy" onSelect={select} />
    </>
  );
}
