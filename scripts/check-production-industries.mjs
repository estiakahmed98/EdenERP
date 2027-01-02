import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
import { parse } from "@formatjs/icu-messageformat-parser";
function load(relative) {
  const output = ts.transpileModule(
    fs.readFileSync(new URL(relative, import.meta.url), "utf8"),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
      },
    },
  ).outputText;
  const module = { exports: {} };
  new Function("module", "exports", "require", output)(module, module.exports, (id) => {
    assert.equal(id, "@/lib/i18n/t-types");
    return load("../lib/i18n/t-types.ts");
  });
  return module.exports;
}
const { steelWeight, riceMassBalance, feedBalance } = load(
  "../components/industries/manufacturing/calculations.ts",
);
const { industrySlugs, pages: getPages, steelExample, riceExample } = load(
  "../components/industries/manufacturing/data.ts",
);
assert.deepEqual(steelWeight(18400, 8600, [4000, 3200]), {
  net: 9800,
  allocated: 7200,
  remaining: 2600,
});
assert.deepEqual(steelWeight(10, 2, [9]), {
  net: 8,
  allocated: 9,
  remaining: -1,
});
assert.deepEqual(steelWeight(0, 0, []), { net: 0, allocated: 0, remaining: 0 });
assert.deepEqual(steelWeight(0.3, 0.1, [0.1, 0.1]), {
  net: 0.2,
  allocated: 0.2,
  remaining: 0,
});
assert.equal(steelWeight(1.2344, 0, [0.2344]).remaining, 1);
assert.throws(() => steelWeight(10, 11, []));
for (const invalid of [-1, NaN, Infinity, 100000001]) {
  assert.throws(() => steelWeight(invalid, 0, []));
  assert.throws(() => steelWeight(100, invalid, []));
  assert.throws(() => steelWeight(100, 0, [invalid]));
}
assert.deepEqual(riceMassBalance(riceExample.input, riceExample), {
  recorded: 9800,
  unassigned: 200,
  headRicePercent: 65,
  ricePercent: 70,
});
assert.deepEqual(
  riceMassBalance(10, { headRice: 0, brokenRice: 0, bran: 0, husk: 0 }),
  { recorded: 0, unassigned: 10, headRicePercent: 0, ricePercent: 0 },
);
assert.equal(
  riceMassBalance(100, { headRice: 101, brokenRice: 0, bran: 0, husk: 0 })
    .unassigned,
  -1,
);
assert.equal(
  riceMassBalance(0.3, { headRice: 0.1, brokenRice: 0.1, bran: 0.1, husk: 0 })
    .unassigned,
  0,
);
for (const invalid of [0, 0.0004, -1, NaN, Infinity, 100000001])
  assert.throws(() => riceMassBalance(invalid, riceExample));
for (const key of ["headRice", "brokenRice", "bran", "husk"])
  for (const invalid of [-1, NaN, Infinity, 100000001])
    assert.throws(() =>
      riceMassBalance(10000, { ...riceExample, [key]: invalid }),
    );
assert.equal(
  steelWeight(
    steelExample.gross,
    steelExample.tare,
    steelExample.orders.map((row) => row.weight),
  ).net,
  9800,
);
assert.deepEqual(feedBalance(5000, 60, 40, 950), {
  bagged: 4000, recorded: 4950, unassigned: 50,
});
assert.equal(feedBalance(100, 2, 1, 0).unassigned, -25);
assert.throws(() => feedBalance(100, 1.5, 0, 0));
assert.throws(() => feedBalance(100, 0, 0, -1));
assert.deepEqual(industrySlugs, ["steel", "agro-rice", "feed-mill"]);
const messages = JSON.parse(fs.readFileSync("messages/en.json", "utf8")).pages.industriesApp;
// Read raw catalogues so the English fallback cannot mask a missing industry.
function feedKeys(branch, prefix = "") {
  return Object.entries(branch).flatMap(([key, value]) => {
    if (typeof value !== "string") return feedKeys(value, prefix + key + ".");
    assert.ok(value.trim(), prefix + key);
    parse(value);
    return [prefix + key];
  }).sort();
}
const expectedKeys = feedKeys(messages.manufacturing.feed);
for (const locale of ["en", "bn", "zh", "ja", "tr", "ar", "ne", "vi"]) {
  const catalogue = JSON.parse(fs.readFileSync(`messages/${locale}.json`, "utf8"));
  const { feed, data } = catalogue.pages.industriesApp.manufacturing;
  assert.ok(feed && data.feedMill, locale);
  assert.deepEqual(feedKeys(feed), expectedKeys, locale);
  assert.equal(feed.mix.first, feed.ship.first, locale);
  assert.equal(feed.mix.first, "EX-FEED-01", locale);
  for (const [args, field] of [
    [[0, 0, 0, 0], "minimum"],
    [[100, 0.5, 0, 0], "invalidCount"],
    [[100, 1, 0, -1], "invalidWeight"],
  ]) {
    assert.throws(() => feedBalance(...args, feed), { message: feed[field] });
  }
}
const pages = getPages((key) => {
  const value = key.split(".").reduce((obj, part) => obj?.[part], messages);
  assert.equal(typeof value, "string", key);
  return value;
});
for (const slug of industrySlugs) {
  const route = fs.readFileSync(
    `app/[locale]/industries/${slug}/page.tsx`,
    "utf8",
  );
  assert.ok(
    route.includes(`slug="${slug}"`) && !route.includes("ComingSoonPage"),
  );
  assert.equal(pages[slug].stages.length, 4);
  for (const tool of pages[slug].tools) {
    const file = `app/[locale]${tool.href}/page.tsx`;
    assert.ok(fs.existsSync(file), `Missing product preview ${tool.href}`);
    assert.ok(
      !fs.readFileSync(file, "utf8").includes("ComingSoonPage"),
      `Linked placeholder ${tool.href}`,
    );
  }
}
console.log(
  "PASS: steel gram-based weighment/allocation, rice mass-balance boundaries, feed packing, all three routes and implemented preview destinations.",
);
