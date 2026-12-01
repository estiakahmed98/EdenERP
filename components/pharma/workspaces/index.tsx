"use client";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { PharmaSlug } from "../registry";
import LoadingWorkspace from "../loading";
import { usePharma, Panel, Note, RecordTools } from "../ui";
import { recordsOf } from "../model";
const workspaces: Record<PharmaSlug, ComponentType> = {
  "pharma-settings": dynamic(() => import("./pharma-settings"), {
    loading: LoadingWorkspace,
  }),
  "signatures-audit-trail": dynamic(() => import("./signatures-audit-trail"), {
    loading: LoadingWorkspace,
  }),
  "market-incentives": dynamic(() => import("./market-incentives"), {
    loading: LoadingWorkspace,
  }),
  "tenders-targets": dynamic(() => import("./tenders-targets"), {
    loading: LoadingWorkspace,
  }),
  "samples-promotion": dynamic(() => import("./samples-promotion"), {
    loading: LoadingWorkspace,
  }),
  "field-force": dynamic(() => import("./field-force"), {
    loading: LoadingWorkspace,
  }),
  "pharmacovigilance-export": dynamic(
    () => import("./pharmacovigilance-export"),
    { loading: LoadingWorkspace },
  ),
  narcotics: dynamic(() => import("./narcotics"), {
    loading: LoadingWorkspace,
  }),
  "validation-training": dynamic(() => import("./validation-training"), {
    loading: LoadingWorkspace,
  }),
  "environment-calibration": dynamic(
    () => import("./environment-calibration"),
    { loading: LoadingWorkspace },
  ),
  stability: dynamic(() => import("./stability"), {
    loading: LoadingWorkspace,
  }),
  "product-quality-review": dynamic(() => import("./product-quality-review"), {
    loading: LoadingWorkspace,
  }),
  complaints: dynamic(() => import("./complaints"), {
    loading: LoadingWorkspace,
  }),
  "change-control": dynamic(() => import("./change-control"), {
    loading: LoadingWorkspace,
  }),
  "gmp-capa": dynamic(() => import("./gmp-capa"), {
    loading: LoadingWorkspace,
  }),
  "deviations-oos": dynamic(() => import("./deviations-oos"), {
    loading: LoadingWorkspace,
  }),
  recalls: dynamic(() => import("./recalls"), { loading: LoadingWorkspace }),
  "distribution-genealogy": dynamic(() => import("./distribution-genealogy"), {
    loading: LoadingWorkspace,
  }),
  "equipment-cleaning": dynamic(() => import("./equipment-cleaning"), {
    loading: LoadingWorkspace,
  }),
  "batch-records": dynamic(() => import("./batch-records"), {
    loading: LoadingWorkspace,
  }),
  "packaging-instructions": dynamic(() => import("./packaging-instructions"), {
    loading: LoadingWorkspace,
  }),
  "master-formulas": dynamic(() => import("./master-formulas"), {
    loading: LoadingWorkspace,
  }),
  "retained-samples": dynamic(() => import("./retained-samples"), {
    loading: LoadingWorkspace,
  }),
  specifications: dynamic(() => import("./specifications"), {
    loading: LoadingWorkspace,
  }),
  "quarantine-release": dynamic(() => import("./quarantine-release"), {
    loading: LoadingWorkspace,
  }),
  "approved-sources": dynamic(() => import("./approved-sources"), {
    loading: LoadingWorkspace,
  }),
  registrations: dynamic(() => import("./registrations"), {
    loading: LoadingWorkspace,
  }),
  "licences-supervisors": dynamic(() => import("./licences-supervisors"), {
    loading: LoadingWorkspace,
  }),
  "sites-lines": dynamic(() => import("./sites-lines"), {
    loading: LoadingWorkspace,
  }),
};
export default function Workspace({ slug }: { slug: PharmaSlug }) {
  const { t, state } = usePharma();
  if (
    !["narcotics", "signatures-audit-trail", "pharma-settings"].includes(
      slug,
    ) &&
    !recordsOf(state, slug).length
  ) {
    return (
      <Panel title={t("ui.records")}>
        <Note>{t("ui.empty")}</Note>
        <RecordTools kind={slug} />
      </Panel>
    );
  }
  const Component = workspaces[slug];
  return <Component />;
}
