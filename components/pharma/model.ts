import { pharmaPages, type PharmaSlug } from "./registry.ts";
export type { PharmaSlug } from "./registry.ts";

export type DemoRole = "operator" | "reviewer" | "observer";
export type Phase =
  | "draft"
  | "review"
  | "approved"
  | "quarantined"
  | "released"
  | "closed"
  | "archived";
export type FieldValue = string | number | boolean;
export type Fields = Record<string, FieldValue>;
export type Attachment = { name: string; size: number; type: string };
export type PharmaRecord = {
  id: string;
  kind: PharmaSlug;
  name: string;
  phase: Phase;
  version: number;
  revision: number;
  maker: DemoRole;
  related: string[];
  fields: Fields;
  checks: string[];
  observations: { day: string; value: number }[];
  files: Attachment[];
  supersedes?: string;
};
export type AuditEvent = {
  sequence: number;
  recordId: string;
  kind: PharmaSlug;
  actor: DemoRole;
  action: string;
  reason: string;
  at: string;
  before: string;
  after: string;
};
export type StockMovement = {
  id: string;
  direction: "in" | "out";
  amount: number;
  reference: string;
  actor: DemoRole;
  at: string;
};
export type DemoState = {
  records: PharmaRecord[];
  audit: readonly AuditEvent[];
  movements: StockMovement[];
  settings: {
    referenceDate: string;
    reviewDays: number;
    retentionDays: number;
  };
  sequence: number;
};
export type Command =
  | {
      type: "create";
      kind: PharmaSlug;
      name: string;
      fields?: Fields;
      related?: string[];
      files?: Attachment[];
    }
  | {
      type: "edit";
      id: string;
      version: number;
      name: string;
      fields: Fields;
      related: string[];
      files: Attachment[];
    }
  | {
      type:
        | "submit"
        | "approve"
        | "amend"
        | "archive"
        | "advance"
        | "release"
        | "close";
      id: string;
      version: number;
      reason: string;
    }
  | { type: "check"; id: string; version: number; check: string }
  | { type: "observe"; id: string; version: number; day: string; value: number }
  | { type: "effectiveness"; id: string; version: number; reason: string }
  | { type: "custody"; id: string; version: number; reason: string }
  | {
      type: "movement";
      direction: "in" | "out";
      amount: number;
      reference: string;
    }
  | {
      type: "settings";
      referenceDate: string;
      reviewDays: number;
      retentionDays: number;
      reason: string;
    };
export type Result =
  | { ok: true; state: DemoState; recordId: string }
  | { ok: false; error: string };

export const requiredChecks: Partial<Record<PharmaSlug, readonly string[]>> = {
  "packaging-instructions": ["lineClear", "labels", "reconciliation"],
  "equipment-cleaning": ["cleaning", "inspection", "log"],
  "gmp-capa": ["rootCause", "implementation"],
  "change-control": ["impact", "documents"],
  registrations: ["identity", "documents", "market"],
  "validation-training": ["protocol", "evidence", "competency"],
  "pharmacovigilance-export": ["triage", "documents", "verification"],
};
export function validDay(value: string): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value + "T00:00:00Z")) &&
    new Date(value + "T00:00:00Z").toISOString().slice(0, 10) === value
  );
}
export const finite = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n) && Math.abs(n) <= 1e9;
export const amount = (n: unknown): n is number => finite(n) && n > 0;
export const integer = (n: unknown): n is number =>
  finite(n) && Number.isInteger(n) && n >= 0;
export function incentive(
  target: number,
  actual: number,
  rate: number,
  cap: number,
): number | null {
  if (
    !amount(target) ||
    !finite(actual) ||
    actual < 0 ||
    !finite(rate) ||
    rate < 0 ||
    rate > 100 ||
    !finite(cap) ||
    cap < 0
  )
    return null;
  const result = Math.min((Math.max(0, actual - target) * rate) / 100, cap);
  return Number.isFinite(result) ? Math.round(result * 100) / 100 : null;
}
export const balance = (state: DemoState) =>
  100 +
  state.movements.reduce(
    (sum, m) => sum + (m.direction === "in" ? m.amount : -m.amount),
    0,
  );
export const find = (state: DemoState, id: string) =>
  state.records.find((r) => r.id === id);
export const recordsOf = (state: DemoState, kind: PharmaSlug) =>
  state.records.filter((r) => r.kind === kind && r.phase !== "archived");
export function available(state: DemoState, batch: PharmaRecord): number {
  const shipped = recordsOf(state, "distribution-genealogy")
    .filter((r) => r.phase === "approved" && r.related.includes(batch.id))
    .reduce((sum, r) => sum + Number(r.fields.quantity), 0);
  return Number(batch.fields.quantity) - shipped;
}
export function isRecalled(state: DemoState, id: string): boolean {
  return recordsOf(state, "recalls").some(
    (r) =>
      r.related.includes(id) &&
      (r.phase === "approved" || r.phase === "closed"),
  );
}
const baseFields = (kind: PharmaSlug): Fields => {
  switch (kind) {
    case "sites-lines":
      return { quantity: 1000, area: "DEMO-A" };
    case "licences-supervisors":
      return { date: "2027-08-31", supervisor: "DEMO-SUP01" };
    case "registrations":
      return { date: "2027-08-31", market: "DEMO-M01" };
    case "approved-sources":
      return {
        material: "DEMO-RM01",
        supplier: "DEMO-SUPPLIER01",
        date: "2027-08-31",
      };
    case "quarantine-release":
      return { quantity: 100, lower: 0, upper: 10 };
    case "specifications":
      return { lower: 0, upper: 10, unit: "DEMO-U" };
    case "retained-samples":
      return { quantity: 5, date: "2027-12-01", checkedOut: false };
    case "master-formulas":
      return { componentA: 75, componentB: 25, quantity: 100 };
    case "packaging-instructions":
      return { quantity: 10, material: "DEMO-PACK01" };
    case "batch-records":
      return { quantity: 100, stage: 0 };
    case "equipment-cleaning":
      return { date: "2027-08-31", clean: false };
    case "distribution-genealogy":
      return { quantity: 10, customer: "DEMO-C01" };
    case "recalls":
      return { scope: "DEMO-B00", note: "" };
    case "deviations-oos":
      return { stage: 0, note: "" };
    case "gmp-capa":
      return { note: "", effective: false };
    case "change-control":
      return { note: "", area: "DEMO-A" };
    case "complaints":
      return { note: "", stage: 0 };
    case "product-quality-review":
      return { date: "2026-12-01", note: "" };
    case "stability":
      return { date: "2026-12-01", lower: 0, upper: 10 };
    case "environment-calibration":
      return { date: "2027-08-31", lower: 0, upper: 10 };
    case "validation-training":
      return { staff: "DEMO-STAFF01", note: "" };
    case "narcotics":
      return { quantity: 100, note: "" };
    case "pharmacovigilance-export":
      return { market: "DEMO-M01", note: "" };
    case "field-force":
      return { territory: "DEMO-T01", quantity: 5, stage: 0, note: "" };
    case "samples-promotion":
      return { quantity: 10, stock: 100, representative: "DEMO-REP01" };
    case "tenders-targets":
      return { quantity: 100, value: 10000, stage: 0 };
    case "market-incentives":
      return { target: 10000, actual: 12000, rate: 3, cap: 500 };
    default:
      return { note: "" };
  }
};
const prefixes: Record<PharmaSlug, string> = Object.fromEntries(
  pharmaPages.map((p, i) => [p.slug, `P${String(i + 1).padStart(2, "0")}`]),
) as Record<PharmaSlug, string>;
export function initialState(): DemoState {
  const records: PharmaRecord[] = pharmaPages
    .filter(
      (p) => !["signatures-audit-trail", "pharma-settings"].includes(p.slug),
    )
    .flatMap((p) =>
      [0, 1].map((i) => ({
        id: `DEMO-${prefixes[p.slug]}-${i + 1}`,
        kind: p.slug,
        name: `DEMO-${prefixes[p.slug]}-${i + 1}`,
        phase: (i === 0 ? "approved" : "draft") as Phase,
        version: 1,
        revision: 1,
        maker: "operator" as DemoRole,
        fields: baseFields(p.slug),
        related: [],
        checks: i === 0 ? [...(requiredChecks[p.slug] ?? [])] : [],
        observations: [],
        files: [],
      })),
    );
  const get = (kind: PharmaSlug, index = 0) =>
    records.filter((r) => r.kind === kind)[index];
  get("approved-sources").related = [get("sites-lines").id];
  get("quarantine-release").phase = "released";
  get("quarantine-release").related = [
    get("approved-sources").id,
    get("specifications").id,
  ];
  get("quarantine-release").observations = [{ day: "2026-12-01", value: 5 }];
  get("quarantine-release", 1).phase = "quarantined";
  get("quarantine-release", 1).related = [
    get("approved-sources").id,
    get("specifications").id,
  ];
  get("equipment-cleaning").fields.clean = true;
  get("batch-records").phase = "released";
  get("batch-records").fields.stage = 5;
  for (const i of [0, 1])
    get("batch-records", i).related = [
      get("quarantine-release", i).id,
      get("master-formulas").id,
      get("packaging-instructions").id,
      get("equipment-cleaning").id,
    ];
  get("distribution-genealogy").related = [get("batch-records").id];
  get("distribution-genealogy", 1).related = [get("batch-records").id];
  get("retained-samples").related = [get("batch-records").id];
  for (const kind of [
    "recalls",
    "complaints",
    "stability",
    "product-quality-review",
  ] as const) {
    get(kind).related = [get("batch-records").id];
    get(kind).phase = "draft";
  }
  get("gmp-capa").phase = "draft";
  get("gmp-capa").related = [get("deviations-oos").id];
  get("gmp-capa").checks = [];
  get("deviations-oos").phase = "draft";
  get("stability").observations = [
    { day: "2026-10-01", value: 4 },
    { day: "2026-11-01", value: 5 },
    { day: "2026-12-01", value: 6 },
  ];
  get("environment-calibration").observations = [
    { day: "2026-12-01", value: 5 },
  ];
  get("field-force").phase = "draft";
  get("market-incentives").phase = "draft";
  get("retained-samples").phase = "draft";
  return {
    records,
    audit: [],
    movements: [],
    settings: {
      referenceDate: "2026-12-01",
      reviewDays: 7,
      retentionDays: 365,
    },
    sequence: 100,
  };
}
const validateFields = (kind: PharmaSlug, f: Fields): string | null => {
  for (const [key, value] of Object.entries(f)) {
    if (typeof value === "number" && !finite(value)) return "number";
    if (
      typeof value === "string" &&
      (value.length > 2000 || (key === "date" && !validDay(value)))
    )
      return "input";
  }
  if ("quantity" in f && !amount(f.quantity)) return "quantity";
  if (
    "lower" in f &&
    (!finite(f.lower) || !finite(f.upper) || f.lower >= f.upper)
  )
    return "limits";
  if (
    kind === "master-formulas" &&
    (!finite(f.componentA) ||
      !finite(f.componentB) ||
      f.componentA < 0 ||
      f.componentB < 0 ||
      Math.abs(f.componentA + f.componentB - 100) > 1e-6)
  )
    return "formula";
  if (
    kind === "market-incentives" &&
    incentive(
      Number(f.target),
      Number(f.actual),
      Number(f.rate),
      Number(f.cap),
    ) === null
  )
    return "number";
  if (
    kind === "samples-promotion" &&
    (!finite(f.stock) || Number(f.quantity) > f.stock || f.stock < 0)
  )
    return "stock";
  return null;
};
export const relationships: Partial<Record<PharmaSlug, PharmaSlug[]>> = {
  "approved-sources": ["sites-lines", "licences-supervisors"],
  "quarantine-release": ["approved-sources", "specifications"],
  "retained-samples": ["batch-records"],
  "master-formulas": ["specifications"],
  "packaging-instructions": ["sites-lines"],
  "batch-records": [
    "quarantine-release",
    "master-formulas",
    "packaging-instructions",
    "equipment-cleaning",
  ],
  "distribution-genealogy": ["batch-records", "tenders-targets"],
  recalls: ["batch-records"],
  "deviations-oos": [
    "batch-records",
    "stability",
    "quarantine-release",
    "environment-calibration",
  ],
  "gmp-capa": ["deviations-oos"],
  "change-control": [
    "master-formulas",
    "specifications",
    "packaging-instructions",
  ],
  complaints: ["batch-records"],
  "product-quality-review": ["batch-records"],
  stability: ["batch-records", "specifications"],
  "validation-training": ["change-control"],
  "samples-promotion": ["field-force"],
  "pharmacovigilance-export": ["batch-records"],
};
export const singleRelations: readonly PharmaSlug[] = [
  "quarantine-release",
  "batch-records",
  "distribution-genealogy",
  "recalls",
];
function validRelations(state: DemoState, kind: PharmaSlug, ids: string[]) {
  const linked = ids.map((id) => find(state, id));
  if (
    linked.some(
      (r) =>
        !r || r.phase === "archived" || !relationships[kind]?.includes(r.kind),
    )
  )
    return false;
  return (
    !singleRelations.includes(kind) ||
    new Set(linked.map((r) => r!.kind)).size === linked.length
  );
}

export const protectedFields = [
  "stage",
  "effective",
  "snapshot",
  "clean",
  "checkedOut",
] as const;
function commit(
  state: DemoState,
  next: DemoState,
  recordId: string,
  kind: PharmaSlug,
  role: DemoRole,
  action: string,
  reason: string,
  at: string,
  before: unknown,
  after: unknown,
): Result {
  const sequence = state.sequence + 1;
  const event = Object.freeze({
    sequence,
    recordId,
    kind,
    actor: role,
    action,
    reason,
    at,
    before: JSON.stringify(before),
    after: JSON.stringify(after),
  });
  return {
    ok: true,
    state: { ...next, sequence, audit: Object.freeze([...state.audit, event]) },
    recordId,
  };
}
/** Browser-session simulation only. This is not a server authorization boundary. */
export function execute(
  state: DemoState,
  role: DemoRole,
  command: Command,
  at: string,
): Result {
  const fail = (error: string): Result => ({ ok: false, error });
  if (role === "observer") return fail("role");
  if (!validDay(at.slice(0, 10))) return fail("input");
  if (command.type === "movement") {
    if (role !== "reviewer") return fail("role");
    if (
      !amount(command.amount) ||
      command.reference.trim().length < 3 ||
      command.reference.length > 150
    )
      return fail("input");
    if (command.direction !== "in" && command.direction !== "out")
      return fail("input");
    if (command.direction === "out" && command.amount > balance(state))
      return fail("stock");
    const movement = {
      id: `DEMO-MOVE-${state.sequence + 1}`,
      direction: command.direction,
      amount: command.amount,
      reference: command.reference.trim(),
      actor: role,
      at,
    };
    return commit(
      state,
      { ...state, movements: [...state.movements, movement] },
      movement.id,
      "narcotics",
      role,
      command.type,
      command.reference,
      at,
      balance(state),
      balance(state) +
        (command.direction === "in" ? command.amount : -command.amount),
    );
  }
  if (command.type === "settings") {
    if (role !== "reviewer") return fail("role");
    if (
      !validDay(command.referenceDate) ||
      !integer(command.reviewDays) ||
      command.reviewDays < 1 ||
      command.reviewDays > 365 ||
      !integer(command.retentionDays) ||
      command.retentionDays < 1 ||
      command.retentionDays > 36500 ||
      command.reason.trim().length < 3
    )
      return fail("input");
    const settings = {
      referenceDate: command.referenceDate,
      reviewDays: command.reviewDays,
      retentionDays: command.retentionDays,
    };
    return commit(
      state,
      { ...state, settings },
      "DEMO-SETTINGS",
      "pharma-settings",
      role,
      command.type,
      command.reason,
      at,
      state.settings,
      settings,
    );
  }
  if (command.type === "create") {
    if (role !== "operator") return fail("role");
    if (
      !pharmaPages.some((p) => p.slug === command.kind) ||
      command.name.trim().length < 3 ||
      command.name.length > 100
    )
      return fail("input");
    const fields = { ...baseFields(command.kind), ...command.fields };
    if (
      protectedFields.some(
        (key) =>
          command.fields &&
          key in command.fields &&
          command.fields[key] !== baseFields(command.kind)[key],
      )
    )
      return fail("workflow");
    const error = validateFields(command.kind, fields);
    if (error) return fail(error);
    if (!validRelations(state, command.kind, command.related ?? []))
      return fail("relation");
    if (
      (command.files ?? []).some(
        (f) =>
          f.size > 2 * 1024 * 1024 ||
          f.size < 0 ||
          !/\.(pdf|png|jpe?g|csv|xlsx)$/i.test(f.name),
      )
    )
      return fail("file");
    const record: PharmaRecord = {
      id: `DEMO-${prefixes[command.kind]}-${state.sequence + 1}`,
      kind: command.kind,
      name: command.name.trim(),
      phase: command.kind === "quarantine-release" ? "quarantined" : "draft",
      version: 1,
      revision: 1,
      maker: role,
      fields,
      related: [...new Set(command.related ?? [])],
      checks: [],
      observations: [],
      files: command.files ?? [],
    };
    return commit(
      state,
      { ...state, records: [...state.records, record] },
      record.id,
      record.kind,
      role,
      command.type,
      "",
      at,
      null,
      record,
    );
  }
  if (!("id" in command)) return fail("input");
  const current = find(state, command.id);
  if (!current) return fail("missing");
  if (current.version !== command.version) return fail("stale");
  if (current.phase === "archived") return fail("locked");
  const next: PharmaRecord = structuredClone(current);
  const reason = "reason" in command ? command.reason.trim() : "";
  if (
    ["approve", "release", "close", "archive", "amend"].includes(
      command.type,
    ) &&
    reason.length < 3
  )
    return fail("reason");
  if (command.type === "amend") {
    if (
      role !== "operator" ||
      !["approved", "released", "closed"].includes(current.phase)
    )
      return fail("locked");
    const revision = {
      ...next,
      id: `${next.id}-R${state.sequence + 1}`,
      version: 1,
      revision: next.revision + 1,
      phase: (current.kind === "quarantine-release"
        ? "quarantined"
        : "draft") as Phase,
      maker: role,
      supersedes: next.id,
      checks: [],
      observations: [],
    };
    if ("stage" in revision.fields) revision.fields.stage = 0;
    if ("effective" in revision.fields) revision.fields.effective = false;
    if ("clean" in revision.fields) revision.fields.clean = false;
    delete revision.fields.snapshot;
    return commit(
      state,
      { ...state, records: [...state.records, revision] },
      revision.id,
      revision.kind,
      role,
      command.type,
      reason,
      at,
      current,
      revision,
    );
  }
  if (command.type === "edit") {
    if (
      role !== "operator" ||
      !["draft", "quarantined"].includes(current.phase)
    )
      return fail("locked");
    if (current.kind === "batch-records" && Number(current.fields.stage) > 0)
      return fail("locked");
    if (
      command.name.trim().length < 3 ||
      command.name.length > 100 ||
      command.related.some((id) => id === current.id || !find(state, id))
    )
      return fail("input");
    if (!validRelations(state, current.kind, command.related))
      return fail("relation");
    const error = validateFields(current.kind, command.fields);
    if (error) return fail(error);
    if (
      protectedFields.some((key) => command.fields[key] !== current.fields[key])
    )
      return fail("workflow");
    if (
      command.files.some(
        (f) =>
          f.size > 2 * 1024 * 1024 ||
          f.size < 0 ||
          !/\.(pdf|png|jpe?g|csv|xlsx)$/i.test(f.name),
      )
    )
      return fail("file");
    next.name = command.name.trim();
    next.fields = { ...command.fields };
    next.related = [...new Set(command.related)];
    next.files = command.files;
    next.maker = role;
    next.checks = [];
    if (current.kind === "quarantine-release") next.observations = [];
  } else if (command.type === "submit") {
    if (role !== "operator" || current.phase !== "draft") return fail("role");
    const error = validateFields(current.kind, current.fields);
    if (error) return fail(error);
    if (current.kind === "tenders-targets" && Number(current.fields.stage) < 3)
      return fail("workflow");
    if (
      (requiredChecks[current.kind] ?? []).some(
        (key) => !current.checks.includes(key),
      )
    )
      return fail("checks");
    next.phase = "review";
  } else if (command.type === "approve") {
    if (
      role !== "reviewer" ||
      current.phase !== "review" ||
      current.maker === role
    )
      return fail("review");
    if (
      current.kind === "batch-records" ||
      current.kind === "quarantine-release"
    )
      return fail("workflow");
    if (current.kind === "distribution-genealogy") {
      const batch = current.related
        .map((id) => find(state, id))
        .find((r) => r?.kind === "batch-records");
      if (!batch || batch.phase !== "released" || isRecalled(state, batch.id))
        return fail("batch");
      if (Number(current.fields.quantity) > available(state, batch))
        return fail("stock");
    }
    if (current.kind === "samples-promotion") {
      const allocated = recordsOf(state, "samples-promotion")
        .filter((r) => r.phase === "approved")
        .reduce((sum, r) => sum + Number(r.fields.quantity), 0);
      if (Number(current.fields.quantity) > 100 - allocated)
        return fail("stock");
    }
    if (
      ["approved-sources", "licences-supervisors", "registrations"].includes(
        current.kind,
      ) &&
      String(current.fields.date) < state.settings.referenceDate
    )
      return fail("expired");
    if (
      current.kind === "recalls" &&
      !current.related.some((id) => {
        const batch = find(state, id);
        return batch?.kind === "batch-records" && batch.phase === "released";
      })
    )
      return fail("relation");
    if (current.kind === "gmp-capa") return fail("workflow");
    next.phase = "approved";
    if (current.kind === "equipment-cleaning") next.fields.clean = true;
    if (current.kind === "product-quality-review")
      next.fields.snapshot = JSON.stringify({
        batches: recordsOf(state, "batch-records").length,
        deviations: recordsOf(state, "deviations-oos").length,
        capa: recordsOf(state, "gmp-capa").length,
      });
  } else if (command.type === "check") {
    const allowed = [
      ...(requiredChecks[current.kind] ?? []),
      "batchQC",
      "implementation",
      "verification",
      ...recordsOf(state, "distribution-genealogy").map((r) => `ack:${r.id}`),
    ];
    if (!allowed.includes(command.check)) return fail("input");
    if (command.check === "batchQC") {
      if (
        role !== "reviewer" ||
        current.kind !== "batch-records" ||
        Number(current.fields.stage) !== 3
      )
        return fail("role");
    } else if (command.check.startsWith("ack:")) {
      if (
        role !== "reviewer" ||
        current.kind !== "recalls" ||
        current.phase !== "approved"
      )
        return fail("role");
      const shipment = find(state, command.check.slice(4));
      if (
        !shipment ||
        !shipment.related.some((id) => current.related.includes(id))
      )
        return fail("relation");
    } else if (
      current.kind === "change-control" &&
      current.phase === "approved" &&
      ["implementation", "verification"].includes(command.check)
    ) {
      if (
        command.check === "implementation"
          ? role !== "operator"
          : role !== "reviewer" || !current.checks.includes("implementation")
      )
        return fail("role");
    } else if (
      !(requiredChecks[current.kind] ?? []).includes(command.check) ||
      role !== "operator" ||
      !["draft", "quarantined"].includes(current.phase)
    )
      return fail("locked");
    next.checks = next.checks.includes(command.check)
      ? next.checks.filter((key) => key !== command.check)
      : [...next.checks, command.check];
    if (current.kind === "change-control" && command.check === "implementation")
      next.checks = next.checks.filter((key) => key !== "verification");
  } else if (command.type === "observe") {
    if (
      role !== "operator" ||
      !["stability", "environment-calibration", "quarantine-release"].includes(
        current.kind,
      ) ||
      ["released", "closed", "approved"].includes(current.phase)
    )
      return fail("locked");
    if (!validDay(command.day) || !finite(command.value)) return fail("input");
    if (current.observations.some((o) => o.day === command.day))
      return fail("duplicate");
    next.observations = [
      ...next.observations,
      { day: command.day, value: command.value },
    ].sort((a, b) => a.day.localeCompare(b.day));
  } else if (command.type === "advance") {
    if (role !== "operator" || current.phase !== "draft") return fail("role");
    const stage = Number(current.fields.stage ?? 0);
    if (current.kind === "batch-records") {
      const related = current.related.map((id) => find(state, id));
      if (
        !related.some(
          (r) => r?.kind === "quarantine-release" && r.phase === "released",
        ) ||
        !related.some(
          (r) => r?.kind === "master-formulas" && r.phase === "approved",
        ) ||
        !related.some(
          (r) =>
            r?.kind === "equipment-cleaning" &&
            r.phase === "approved" &&
            r.fields.clean &&
            String(r.fields.date) >= state.settings.referenceDate,
        )
      )
        return fail("dependencies");
      if (stage === 3 && !current.checks.includes("batchQC"))
        return fail("quality");
      if (
        stage >= 4 &&
        !related.some(
          (r) => r?.kind === "packaging-instructions" && r.phase === "approved",
        )
      )
        return fail("dependencies");
      if (stage >= 5) return fail("workflow");
    } else if (
      ![
        "deviations-oos",
        "complaints",
        "field-force",
        "tenders-targets",
      ].includes(current.kind) ||
      stage >= 3
    )
      return fail("workflow");
    if (reason.length < 3) return fail("reason");
    next.fields.stage = stage + 1;
  } else if (command.type === "release") {
    if (role !== "reviewer" || current.maker === role) return fail("review");
    if (
      current.kind === "quarantine-release" &&
      current.phase === "quarantined"
    ) {
      const source = current.related
        .map((id) => find(state, id))
        .find((r) => r?.kind === "approved-sources");
      const spec = current.related
        .map((id) => find(state, id))
        .find((r) => r?.kind === "specifications");
      if (
        !source ||
        source.phase !== "approved" ||
        String(source.fields.date) < state.settings.referenceDate ||
        !spec ||
        spec.phase !== "approved"
      )
        return fail("dependencies");
      if (
        !current.observations.length ||
        current.observations.some(
          (o) =>
            o.value < Number(spec.fields.lower) ||
            o.value > Number(spec.fields.upper),
        )
      )
        return fail("quality");
    } else if (current.kind === "batch-records" && current.phase === "draft") {
      if (
        current.fields.stage !== 5 ||
        !current.checks.includes("batchQC") ||
        isRecalled(state, current.id)
      )
        return fail("quality");
      const dependencies = current.related.map((id) => find(state, id));
      if (
        !dependencies.some(
          (r) => r?.kind === "quarantine-release" && r.phase === "released",
        ) ||
        !dependencies.some(
          (r) => r?.kind === "master-formulas" && r.phase === "approved",
        ) ||
        !dependencies.some(
          (r) => r?.kind === "packaging-instructions" && r.phase === "approved",
        ) ||
        !dependencies.some(
          (r) =>
            r?.kind === "equipment-cleaning" &&
            r.phase === "approved" &&
            r.fields.clean &&
            String(r.fields.date) >= state.settings.referenceDate,
        )
      )
        return fail("dependencies");
    } else return fail("workflow");
    next.phase = "released";
  } else if (command.type === "custody") {
    if (
      role !== "operator" ||
      current.kind !== "retained-samples" ||
      !["draft", "approved"].includes(current.phase) ||
      reason.length < 3
    )
      return fail("role");
    next.fields.checkedOut = !current.fields.checkedOut;
  } else if (command.type === "effectiveness") {
    if (
      role !== "reviewer" ||
      current.kind !== "gmp-capa" ||
      current.phase !== "review" ||
      reason.length < 3 ||
      !(requiredChecks["gmp-capa"] ?? []).every((key) =>
        current.checks.includes(key),
      )
    )
      return fail("review");
    next.fields.effective = true;
  } else if (command.type === "close") {
    if (role !== "reviewer") return fail("role");
    if (current.phase === "closed") return fail("locked");
    if (current.kind === "gmp-capa") {
      if (
        current.phase !== "review" ||
        !current.fields.effective ||
        String(current.fields.note).trim().length < 3
      )
        return fail("quality");
    } else if (current.kind === "recalls") {
      const affected = recordsOf(state, "distribution-genealogy").filter(
        (r) =>
          r.phase === "approved" &&
          r.related.some((id) => current.related.includes(id)),
      );
      if (
        current.phase !== "approved" ||
        affected.some((r) => !current.checks.includes(`ack:${r.id}`))
      )
        return fail("checks");
    } else if (current.kind === "deviations-oos") {
      const capa = recordsOf(state, "gmp-capa").filter((r) =>
        r.related.includes(current.id),
      );
      if (
        !capa.length ||
        capa.some((r) => r.phase !== "closed") ||
        Number(current.fields.stage) !== 3
      )
        return fail("dependencies");
    } else if (current.kind === "complaints") {
      if (
        String(current.fields.note).trim().length < 3 ||
        Number(current.fields.stage) !== 3
      )
        return fail("quality");
    } else if (
      ![
        "change-control",
        "validation-training",
        "pharmacovigilance-export",
      ].includes(current.kind) ||
      current.phase !== "approved"
    )
      return fail("workflow");
    if (
      current.kind === "change-control" &&
      !["implementation", "verification"].every((key) =>
        current.checks.includes(key),
      )
    )
      return fail("checks");
    next.phase = "closed";
  } else if (command.type === "archive") {
    if (
      ["distribution-genealogy", "samples-promotion"].includes(current.kind) &&
      current.phase === "approved"
    )
      return fail("locked");
    if (
      current.kind === "recalls" &&
      ["approved", "closed"].includes(current.phase)
    )
      return fail("locked");
    if (
      role !== "reviewer" ||
      state.records.some(
        (r) => r.phase !== "archived" && r.related.includes(current.id),
      )
    )
      return fail("referenced");
    next.phase = "archived";
  } else return fail("input");
  next.version++;
  return commit(
    state,
    {
      ...state,
      records: state.records.map((r) => (r.id === next.id ? next : r)),
    },
    next.id,
    next.kind,
    role,
    command.type,
    reason,
    at,
    current,
    next,
  );
}
export function csvCell(value: unknown): string {
  let text = String(value ?? "");
  if (/^[\s]*[=+\-@]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}
