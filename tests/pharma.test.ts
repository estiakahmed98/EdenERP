import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  initialState,
  execute,
  recordsOf,
  balance,
  available,
  incentive,
  validDay,
  csvCell,
  type PharmaRecord,
  type PharmaSlug,
  type DemoState,
  type Command,
  type DemoRole,
} from "../components/pharma/model.ts";
import { pharmaPages } from "../components/pharma/registry.ts";

const at = "2026-12-01T12:00:00Z";
function record(s: DemoState, kind: PharmaSlug, index = 1) {
  return recordsOf(s, kind)[index];
}
function action(
  s: DemoState,
  r: PharmaRecord,
  type: "submit" | "approve" | "release" | "advance" | "close",
  role: DemoRole = "operator",
) {
  return execute(
    s,
    role,
    { type, id: r.id, version: r.version, reason: "DEMO review evidence" },
    at,
  );
}
function assertFailure(
  s: DemoState,
  c: Command,
  role: DemoRole = "operator",
  error?: string,
) {
  const before = JSON.stringify(s);
  const result = execute(s, role, c, at);
  assert.equal(result.ok, false);
  if (!result.ok && error) assert.equal(result.error, error);
  assert.equal(JSON.stringify(s), before);
}
const pageChecks: Record<PharmaSlug, (s: DemoState) => void> = {
  "sites-lines": (s) => {
    const r = record(s, "sites-lines");
    const x = execute(
      s,
      "operator",
      {
        type: "edit",
        id: r.id,
        version: r.version,
        name: "DEMO revised site",
        fields: { ...r.fields, quantity: 2000 },
        related: [],
        files: [],
      },
      at,
    );
    assert.ok(x.ok);
    if (x.ok)
      assert.equal(
        x.state.records.find((a) => a.id === r.id)?.fields.quantity,
        2000,
      );
  },
  "licences-supervisors": (s) => {
    const r = record(s, "licences-supervisors");
    r.phase = "review";
    r.fields.date = "2020-01-01";
    const x = action(s, r, "approve", "reviewer");
    assert.ok(!x.ok && x.error === "expired");
  },
  registrations: (s) => {
    const r = record(s, "registrations");
    assert.ok(!action(s, r, "submit").ok);
    r.checks = ["identity", "documents", "market"];
    assert.ok(action(s, r, "submit").ok);
  },
  "approved-sources": (s) => {
    const r = record(s, "approved-sources");
    r.phase = "review";
    r.fields.date = "2020-01-01";
    assert.ok(!action(s, r, "approve", "reviewer").ok);
  },
  "quarantine-release": (s) => {
    const r = record(s, "quarantine-release");
    assert.ok(!action(s, r, "release", "reviewer").ok);
    r.observations = [{ day: "2026-12-01", value: 5 }];
    assert.ok(action(s, r, "release", "reviewer").ok);
    r.observations[0].value = 11;
    assert.ok(!action(s, r, "release", "reviewer").ok);
  },
  specifications: (s) => {
    const r = record(s, "specifications");
    assertFailure(
      s,
      {
        type: "edit",
        id: r.id,
        version: r.version,
        name: r.name,
        fields: { ...r.fields, lower: 20 },
        related: [],
        files: [],
      },
      "operator",
      "limits",
    );
  },
  "retained-samples": (s) => {
    const r = record(s, "retained-samples", 0);
    const x = execute(
      s,
      "operator",
      {
        type: "custody",
        id: r.id,
        version: r.version,
        reason: "DEMO laboratory custody",
      },
      at,
    );
    assert.ok(x.ok);
    if (x.ok)
      assert.equal(
        x.state.records.find((a) => a.id === r.id)?.fields.checkedOut,
        true,
      );
  },
  "master-formulas": (s) => {
    assertFailure(
      s,
      {
        type: "create",
        kind: "master-formulas",
        name: "DEMO formula",
        fields: { componentA: 80, componentB: 25 },
      },
      "operator",
      "formula",
    );
  },
  "packaging-instructions": (s) => {
    const r = record(s, "packaging-instructions");
    assert.ok(!action(s, r, "submit").ok);
    r.checks = ["lineClear", "labels", "reconciliation"];
    assert.ok(action(s, r, "submit").ok);
  },
  "batch-records": (s) => {
    const r = record(s, "batch-records");
    assert.ok(!action(s, r, "advance").ok);
    const lot = record(s, "quarantine-release");
    lot.phase = "released";
    assert.ok(action(s, r, "advance").ok);
    assert.ok(!action(s, r, "release", "reviewer").ok);
  },
  "equipment-cleaning": (s) => {
    const r = record(s, "equipment-cleaning");
    r.checks = ["cleaning", "inspection", "log"];
    const a = action(s, r, "submit");
    assert.ok(a.ok);
    if (a.ok) {
      const rr = recordsOf(a.state, r.kind).find((x) => x.id === r.id)!;
      const b = action(a.state, rr, "approve", "reviewer");
      assert.ok(b.ok);
      if (b.ok)
        assert.equal(
          b.state.records.find((x) => x.id === r.id)?.fields.clean,
          true,
        );
    }
  },
  "distribution-genealogy": (s) => {
    const r = record(s, "distribution-genealogy");
    r.phase = "review";
    r.fields.quantity = 1000;
    assert.ok(!action(s, r, "approve", "reviewer").ok);
    assert.equal(available(s, record(s, "batch-records", 0)), 90);
  },
  recalls: (s) => {
    const r = record(s, "recalls", 0);
    r.phase = "approved";
    const shipment = record(s, "distribution-genealogy");
    shipment.phase = "review";
    assert.ok(!action(s, shipment, "approve", "reviewer").ok);
    assert.ok(!action(s, r, "close", "reviewer").ok);
  },
  "deviations-oos": (s) => {
    const r = record(s, "deviations-oos", 0);
    r.fields.stage = 3;
    assert.ok(!action(s, r, "close", "reviewer").ok);
  },
  "gmp-capa": (s) => {
    const r = record(s, "gmp-capa", 0);
    r.phase = "review";
    r.fields.note = "DEMO root cause";
    assert.ok(!action(s, r, "close", "reviewer").ok);
    r.fields.effective = true;
    assert.ok(action(s, r, "close", "reviewer").ok);
  },
  "change-control": (s) => {
    const r = record(s, "change-control");
    assert.ok(!action(s, r, "submit").ok);
    r.checks = ["impact", "documents", "verification"];
    assert.ok(action(s, r, "submit").ok);
  },
  complaints: (s) => {
    const r = record(s, "complaints", 0);
    assert.ok(!action(s, r, "close", "reviewer").ok);
    r.fields.note = "DEMO investigation";
    r.fields.stage = 3;
    assert.ok(action(s, r, "close", "reviewer").ok);
  },
  "product-quality-review": (s) => {
    const r = record(s, "product-quality-review", 0);
    r.phase = "review";
    const x = action(s, r, "approve", "reviewer");
    assert.ok(x.ok);
    if (x.ok)
      assert.ok(x.state.records.find((a) => a.id === r.id)?.fields.snapshot);
  },
  stability: (s) => {
    const r = record(s, "stability", 0);
    assertFailure(
      s,
      {
        type: "observe",
        id: r.id,
        version: r.version,
        day: r.observations[0].day,
        value: 6,
      },
      "operator",
      "duplicate",
    );
  },
  "environment-calibration": (s) => {
    const r = record(s, "environment-calibration");
    assertFailure(
      s,
      {
        type: "observe",
        id: r.id,
        version: r.version,
        day: "2026-02-31",
        value: 3,
      },
      "operator",
      "input",
    );
  },
  "validation-training": (s) => {
    const r = record(s, "validation-training");
    assert.ok(!action(s, r, "submit").ok);
    r.checks = ["protocol", "evidence", "competency"];
    assert.ok(action(s, r, "submit").ok);
  },
  narcotics: (s) => {
    assertFailure(
      s,
      {
        type: "movement",
        direction: "out",
        amount: 101,
        reference: "DEMO reference",
      },
      "reviewer",
      "stock",
    );
    const x = execute(
      s,
      "reviewer",
      {
        type: "movement",
        direction: "in",
        amount: 10,
        reference: "DEMO reference",
      },
      at,
    );
    assert.ok(x.ok);
    if (x.ok) assert.equal(balance(x.state), 110);
  },
  "pharmacovigilance-export": (s) => {
    const r = record(s, "pharmacovigilance-export");
    assert.ok(!action(s, r, "submit").ok);
    r.checks = ["triage", "documents", "verification"];
    assert.ok(action(s, r, "submit").ok);
  },
  "field-force": (s) => {
    const r = record(s, "field-force", 0);
    assert.ok(action(s, r, "advance").ok);
    r.fields.stage = 3;
    assert.ok(!action(s, r, "advance").ok);
  },
  "samples-promotion": (s) => {
    assertFailure(
      s,
      {
        type: "create",
        kind: "samples-promotion",
        name: "DEMO allocation",
        fields: { quantity: 101, stock: 100 },
      },
      "operator",
      "stock",
    );
  },
  "tenders-targets": (s) => {
    const r = record(s, "tenders-targets");
    assert.ok(action(s, r, "advance").ok);
    r.fields.stage = 3;
    assert.ok(!action(s, r, "advance").ok);
  },
  "market-incentives": () => {
    assert.equal(incentive(10000, 12000, 3, 500), 60);
    assert.equal(incentive(10000, 9000, 3, 500), 0);
    assert.equal(incentive(0, 9000, 3, 500), null);
  },
  "signatures-audit-trail": (s) => {
    const x = execute(
      s,
      "operator",
      { type: "create", kind: "sites-lines", name: "DEMO extra site" },
      at,
    );
    assert.ok(x.ok);
    if (x.ok) {
      assert.equal(s.audit.length, 0);
      assert.equal(x.state.audit.length, 1);
      assert.ok(Object.isFrozen(x.state.audit[0]));
      assert.ok(Object.isFrozen(x.state.audit));
    }
  },
  "pharma-settings": (s) => {
    assertFailure(
      s,
      {
        type: "settings",
        referenceDate: "bad",
        reviewDays: 7,
        retentionDays: 365,
        reason: "DEMO settings",
      },
      "reviewer",
      "input",
    );
    assertFailure(
      s,
      {
        type: "settings",
        referenceDate: "2026-12-01",
        reviewDays: 7,
        retentionDays: 365,
        reason: "DEMO settings",
      },
      "operator",
      "role",
    );
  },
};
for (const page of pharmaPages)
  test(page.slug, () => pageChecks[page.slug](initialState()));
test("Pharma denies observer mutations, stale writes and approved record edits", () => {
  const s = initialState();
  const r = record(s, "sites-lines");
  assertFailure(
    s,
    { type: "create", kind: r.kind, name: "DEMO forbidden" },
    "observer",
    "role",
  );
  assertFailure(
    s,
    { type: "submit", id: r.id, version: 0, reason: "DEMO stale" },
    "operator",
    "stale",
  );
  const approved = record(s, "sites-lines", 0);
  assertFailure(
    s,
    {
      type: "edit",
      id: approved.id,
      version: approved.version,
      name: approved.name,
      fields: approved.fields,
      related: [],
      files: [],
    },
    "operator",
    "locked",
  );
});
test("Pharma workflow fields cannot be overwritten to skip batch or CAPA gates", () => {
  const s = initialState();
  const r = record(s, "batch-records");
  assertFailure(
    s,
    {
      type: "edit",
      id: r.id,
      version: r.version,
      name: r.name,
      fields: { ...r.fields, stage: 5 },
      related: r.related,
      files: [],
    },
    "operator",
    "workflow",
  );
  assertFailure(
    s,
    {
      type: "create",
      kind: "gmp-capa",
      name: "DEMO bypass",
      fields: { effective: true },
    },
    "operator",
    "workflow",
  );
});
test("Pharma amendments retain the approved version and audit captures the reason", () => {
  const s = initialState(),
    r = record(s, "specifications", 0);
  const x = execute(
    s,
    "operator",
    {
      type: "amend",
      id: r.id,
      version: r.version,
      reason: "DEMO revised limit",
    },
    at,
  );
  assert.ok(x.ok);
  if (x.ok) {
    assert.deepEqual(
      x.state.records.find((a) => a.id === r.id),
      r,
    );
    const revision = x.state.records.find((a) => a.id === x.recordId)!;
    assert.equal(revision.supersedes, r.id);
    assert.equal(revision.phase, "draft");
    assert.equal(revision.revision, 2);
    assert.equal(x.state.audit[0].reason, "DEMO revised limit");
  }
});
test("Pharma export neutralizes spreadsheet formulas and invalid dates", () => {
  for (const value of ["=SUM(A1)", "+cmd", "-1+1", "@x", "  =1"])
    assert.ok(csvCell(value).startsWith("\"'"));
  assert.equal(validDay("2026-02-31"), false);
  assert.equal(validDay("2024-02-29"), true);
});
test("all implemented Pharma routes retain unique compositions", () => {
  assert.equal(pharmaPages.length, 29);
  assert.equal(new Set(pharmaPages.map((p) => p.design)).size, 29);
  for (const p of pharmaPages) {
    const path = `app/[locale]/apps/pharma/${p.slug}/page.tsx`;
    assert.ok(existsSync(path), `Missing route: ${p.slug}`);
    assert.ok(readFileSync(path, "utf8").includes(`slug="${p.slug}"`));
  }
});

// Exercise connected user journeys by issuing public commands only.
function journey() {
  let state = initialState();
  const get = (id: string) => state.records.find((r) => r.id === id)!;
  function run(command: Command, role: DemoRole = "operator") {
    const result = execute(state, role, command, at);
    assert.ok(result.ok, result.ok ? undefined : result.error);
    state = result.state;
    return result.recordId;
  }
  function move(
    id: string,
    type:
      | "submit"
      | "approve"
      | "advance"
      | "release"
      | "close"
      | "effectiveness"
      | "amend"
      | "archive",
    role: DemoRole = "operator",
  ) {
    return run(
      {
        type,
        id,
        version: get(id).version,
        reason: "DEMO documented evidence",
      },
      role,
    );
  }
  function check(id: string, key: string, role: DemoRole = "operator") {
    run({ type: "check", id, version: get(id).version, check: key }, role);
  }
  return { get, run, move, check, state: () => state };
}

test("Pharma connected material → batch → shipment → recall journey enforces review gates", () => {
  const j = journey();
  const lot = record(j.state(), "quarantine-release").id;
  const batch = record(j.state(), "batch-records").id;
  assertFailure(
    j.state(),
    {
      type: "advance",
      id: batch,
      version: j.get(batch).version,
      reason: "DEMO start",
    },
    "operator",
    "dependencies",
  );
  assertFailure(
    j.state(),
    {
      type: "release",
      id: lot,
      version: j.get(lot).version,
      reason: "DEMO release",
    },
    "reviewer",
    "quality",
  );
  j.run({
    type: "observe",
    id: lot,
    version: j.get(lot).version,
    day: "2026-12-01",
    value: 5,
  });
  j.move(lot, "release", "reviewer");
  for (let step = 0; step < 3; step++) j.move(batch, "advance");
  assertFailure(
    j.state(),
    {
      type: "advance",
      id: batch,
      version: j.get(batch).version,
      reason: "DEMO skip QC",
    },
    "operator",
    "quality",
  );
  j.check(batch, "batchQC", "reviewer");
  j.move(batch, "advance");
  j.move(batch, "advance");
  j.move(batch, "release", "reviewer");
  const shipment = j.run({
    type: "create",
    kind: "distribution-genealogy",
    name: "DEMO connected shipment",
    related: [batch],
    fields: { quantity: 15, customer: "DEMO-C02" },
  });
  j.move(shipment, "submit");
  j.move(shipment, "approve", "reviewer");
  assert.equal(available(j.state(), j.get(batch)), 85);
  const recall = j.run({
    type: "create",
    kind: "recalls",
    name: "DEMO connected recall",
    related: [batch],
  });
  j.move(recall, "submit");
  j.move(recall, "approve", "reviewer");
  const blocked = j.run({
    type: "create",
    kind: "distribution-genealogy",
    name: "DEMO blocked shipment",
    related: [batch],
  });
  j.move(blocked, "submit");
  assertFailure(
    j.state(),
    {
      type: "approve",
      id: blocked,
      version: j.get(blocked).version,
      reason: "DEMO dispatch",
    },
    "reviewer",
    "batch",
  );
  assertFailure(
    j.state(),
    {
      type: "close",
      id: recall,
      version: j.get(recall).version,
      reason: "DEMO close",
    },
    "reviewer",
    "checks",
  );
  j.check(recall, "ack:" + shipment, "reviewer");
  j.move(recall, "close", "reviewer");
  assertFailure(
    j.state(),
    {
      type: "archive",
      id: recall,
      version: j.get(recall).version,
      reason: "DEMO erase hold",
    },
    "reviewer",
    "locked",
  );
  assertFailure(
    j.state(),
    {
      type: "approve",
      id: blocked,
      version: j.get(blocked).version,
      reason: "DEMO dispatch",
    },
    "reviewer",
    "batch",
  );
  const audit = j.state().audit;
  assert.ok(audit.some((e) => e.recordId === lot && e.action === "release"));
  assert.ok(audit.some((e) => e.recordId === batch && e.action === "release"));
  assert.ok(audit.some((e) => e.recordId === recall && e.action === "close"));
});

test("Pharma investigation closes only after independently verified CAPA", () => {
  const j = journey(),
    deviation = record(j.state(), "deviations-oos", 0).id,
    capa = record(j.state(), "gmp-capa", 0).id;
  const r = j.get(capa);
  j.run({
    type: "edit",
    id: capa,
    version: r.version,
    name: r.name,
    fields: { ...r.fields, note: "DEMO cause and corrective evidence" },
    related: r.related,
    files: [],
  });
  j.check(capa, "rootCause");
  j.check(capa, "implementation");
  j.move(capa, "submit");
  assertFailure(
    j.state(),
    {
      type: "close",
      id: capa,
      version: j.get(capa).version,
      reason: "DEMO close",
    },
    "reviewer",
    "quality",
  );
  j.move(capa, "effectiveness", "reviewer");
  j.move(capa, "close", "reviewer");
  for (let i = 0; i < 3; i++) j.move(deviation, "advance");
  j.move(deviation, "close", "reviewer");
  assert.equal(j.get(deviation).phase, "closed");
});

test("Pharma change requires approval, implementation and separate verification in order", () => {
  const j = journey(),
    id = record(j.state(), "change-control").id;
  j.check(id, "impact");
  j.check(id, "documents");
  j.move(id, "submit");
  j.move(id, "approve", "reviewer");
  assertFailure(
    j.state(),
    { type: "check", id, version: j.get(id).version, check: "verification" },
    "reviewer",
    "role",
  );
  j.check(id, "implementation");
  assertFailure(
    j.state(),
    { type: "close", id, version: j.get(id).version, reason: "DEMO close" },
    "reviewer",
    "checks",
  );
  j.check(id, "verification", "reviewer");
  j.move(id, "close", "reviewer");
  assert.equal(j.get(id).phase, "closed");
});

test("Pharma approved shipment cannot be archived to manufacture available stock", () => {
  const s = initialState(),
    r = record(s, "distribution-genealogy", 0);
  assertFailure(
    s,
    {
      type: "archive",
      id: r.id,
      version: r.version,
      reason: "DEMO restore stock",
    },
    "reviewer",
    "locked",
  );
});

test("Pharma multiple pending shipments cannot oversubscribe the released batch", () => {
  const j = journey(),
    batch = record(j.state(), "batch-records", 0).id;
  const ids = [1, 2].map((i) =>
    j.run({
      type: "create",
      kind: "distribution-genealogy",
      name: "DEMO stock reservation " + i,
      related: [batch],
      fields: { quantity: 60 },
    }),
  );
  for (const id of ids) j.move(id, "submit");
  j.move(ids[0], "approve", "reviewer");
  assertFailure(
    j.state(),
    {
      type: "approve",
      id: ids[1],
      version: j.get(ids[1]).version,
      reason: "DEMO oversubscribe",
    },
    "reviewer",
    "stock",
  );
  assert.equal(available(j.state(), j.get(batch)), 30);
});

test("Pharma edited or expired dependencies cannot pass final batch release", () => {
  const j = journey(),
    lot = record(j.state(), "quarantine-release").id,
    batch = record(j.state(), "batch-records").id;
  j.run({
    type: "observe",
    id: lot,
    version: j.get(lot).version,
    day: "2026-12-01",
    value: 5,
  });
  j.move(lot, "release", "reviewer");
  for (let i = 0; i < 3; i++) j.move(batch, "advance");
  j.check(batch, "batchQC", "reviewer");
  j.move(batch, "advance");
  j.move(batch, "advance");
  assertFailure(
    j.state(),
    {
      type: "edit",
      id: batch,
      version: j.get(batch).version,
      name: "DEMO changed batch",
      fields: j.get(batch).fields,
      related: j.get(batch).related,
      files: [],
    },
    "operator",
    "locked",
  );
  j.run(
    {
      type: "settings",
      referenceDate: "2028-01-01",
      reviewDays: 7,
      retentionDays: 365,
      reason: "DEMO future expiry check",
    },
    "reviewer",
  );
  assertFailure(
    j.state(),
    {
      type: "release",
      id: batch,
      version: j.get(batch).version,
      reason: "DEMO expired equipment",
    },
    "reviewer",
    "dependencies",
  );
});

test("Pharma relationship validation rejects wrong record kinds and ambiguous release dependencies", () => {
  const s = initialState(),
    lots = recordsOf(s, "quarantine-release"),
    batch = record(s, "batch-records");
  assertFailure(
    s,
    {
      type: "create",
      kind: "batch-records",
      name: "DEMO mixed lots",
      related: lots.map((r) => r.id),
    },
    "operator",
    "relation",
  );
  assertFailure(
    s,
    {
      type: "create",
      kind: "recalls",
      name: "DEMO wrong reference",
      related: [record(s, "sites-lines").id],
    },
    "operator",
    "relation",
  );
  assertFailure(
    s,
    {
      type: "edit",
      id: batch.id,
      version: batch.version,
      name: batch.name,
      fields: batch.fields,
      related: [record(s, "complaints", 0).id],
      files: [],
    },
    "operator",
    "relation",
  );
});
