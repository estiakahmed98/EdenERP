export const pharmaPages = [
  { slug: "sites-lines", group: "manufacturing", design: "facility" },
  { slug: "licences-supervisors", group: "manufacturing", design: "calendar" },
  { slug: "registrations", group: "manufacturing", design: "dossier" },
  { slug: "approved-sources", group: "manufacturing", design: "matrix" },
  { slug: "quarantine-release", group: "manufacturing", design: "bench" },
  { slug: "specifications", group: "manufacturing", design: "limits" },
  { slug: "retained-samples", group: "manufacturing", design: "shelf" },
  { slug: "master-formulas", group: "manufacturing", design: "formula" },
  { slug: "packaging-instructions", group: "manufacturing", design: "pack" },
  { slug: "batch-records", group: "manufacturing", design: "batch" },
  { slug: "equipment-cleaning", group: "manufacturing", design: "equipment" },
  { slug: "distribution-genealogy", group: "quality", design: "tree" },
  { slug: "recalls", group: "quality", design: "recall" },
  { slug: "deviations-oos", group: "quality", design: "kanban" },
  { slug: "gmp-capa", group: "quality", design: "cause" },
  { slug: "change-control", group: "quality", design: "impact" },
  { slug: "complaints", group: "quality", design: "inbox" },
  { slug: "product-quality-review", group: "quality", design: "lens" },
  { slug: "stability", group: "quality", design: "trend" },
  { slug: "environment-calibration", group: "quality", design: "sensor" },
  { slug: "validation-training", group: "quality", design: "skills" },
  { slug: "narcotics", group: "commercial", design: "ledger" },
  { slug: "pharmacovigilance-export", group: "commercial", design: "safety" },
  { slug: "field-force", group: "commercial", design: "territory" },
  { slug: "samples-promotion", group: "commercial", design: "allocation" },
  { slug: "tenders-targets", group: "commercial", design: "pipeline" },
  { slug: "market-incentives", group: "commercial", design: "scenario" },
  { slug: "signatures-audit-trail", group: "administration", design: "audit" },
  { slug: "pharma-settings", group: "administration", design: "settings" },
] as const;
export type PharmaSlug = (typeof pharmaPages)[number]["slug"];
export const pharmaHref = (slug: PharmaSlug) => `/apps/pharma/${slug}`;
export const pharmaRecordHref = (slug: PharmaSlug, id: string) =>
  `${pharmaHref(slug)}?record=${encodeURIComponent(id)}`;
export const pharmaPage = (slug: PharmaSlug) =>
  pharmaPages.find((p) => p.slug === slug)!;
