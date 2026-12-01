import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import ts from "typescript";
import { parse } from "@formatjs/icu-messageformat-parser";
import { initialState, requiredChecks } from "../components/pharma/model.ts";
import { pharmaPages } from "../components/pharma/registry.ts";

type Messages = { [key: string]: string | Messages };
const files = ["en", "bn"].map((locale) => ({
  locale,
  source: readFileSync(`messages/${locale}.json`, "utf8"),
}));
const catalogues = files.map(({ source }) => JSON.parse(source));
function flatten(obj: Messages, prefix = ""): Record<string, string> {
  return Object.fromEntries(
    Object.entries(obj).flatMap(([key, value]) =>
      typeof value === "string"
        ? [[prefix + key, value]]
        : Object.entries(flatten(value, prefix + key + ".")),
    ),
  );
}
const english = flatten(catalogues[0].pages.pharmaApp),
  bangla = flatten(catalogues[1].pages.pharmaApp);

test("Pharma EN/BN JSON has no duplicate properties and 100% new-branch key parity", () => {
  for (const { locale, source } of files) {
    const ast = ts.parseJsonText(locale + ".json", source);
    assert.doesNotThrow(() => JSON.parse(source));
    function visit(node: ts.Node) {
      if (ts.isObjectLiteralExpression(node)) {
        const names = node.properties.map((p) =>
          p.name && ts.isStringLiteral(p.name)
            ? p.name.text
            : p.name?.getText(ast),
        );
        assert.equal(
          new Set(names).size,
          names.length,
          `Duplicate property in ${locale}`,
        );
      }
      ts.forEachChild(node, visit);
    }
    visit(ast);
  }
  assert.deepEqual(Object.keys(english).sort(), Object.keys(bangla).sort());
  const menus = catalogues.map((c) => flatten(c.layout.header.modules.pharma));
  assert.deepEqual(Object.keys(menus[0]).sort(), Object.keys(menus[1]).sort());
});

test("Pharma ICU messages parse and retain the same placeholders", () => {
  for (const [key, value] of Object.entries(english)) {
    assert.ok(value.trim());
    assert.ok(bangla[key].trim());
    const a = parse(value),
      b = parse(bangla[key]);
    const args = (nodes: ReturnType<typeof parse>) =>
      nodes
        .filter((n) => n.type !== 0)
        .map((n) => ("value" in n ? n.value : ""))
        .sort();
    assert.deepEqual(args(a), args(b), key);
  }
});

test("Pharma rendered labels, dynamic record fields, guards and all 29 page titles have translations", () => {
  const sources = readdirSync("components/pharma/workspaces")
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => "components/pharma/workspaces/" + f)
    .concat(["components/pharma/ui.tsx", "components/pharma/experience.tsx"]);
  const keys = new Set<string>();
  for (const path of sources) {
    const source = readFileSync(path, "utf8"),
      ast = ts.createSourceFile(
        path,
        source,
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX,
      );
    function visit(node: ts.Node) {
      if (
        ts.isCallExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === "t" &&
        node.arguments[0] &&
        ts.isStringLiteral(node.arguments[0])
      )
        keys.add(node.arguments[0].text);
      if (
        ts.isJsxSelfClosingElement(node) &&
        node.tagName.getText(ast) === "ReasonAction"
      )
        for (const attr of node.attributes.properties)
          if (
            ts.isJsxAttribute(attr) &&
            attr.name.getText(ast) === "label" &&
            attr.initializer &&
            ts.isStringLiteral(attr.initializer)
          )
            keys.add("ui." + attr.initializer.text);
      ts.forEachChild(node, visit);
    }
    visit(ast);
  }
  for (const r of initialState().records)
    for (const field of Object.keys(r.fields)) keys.add("field." + field);
  for (const checklist of Object.values(requiredChecks))
    for (const check of checklist ?? []) keys.add("check." + check);
  for (const page of pharmaPages) {
    keys.add(`pages.${page.slug}.title`);
    keys.add(`pages.${page.slug}.description`);
    assert.ok(catalogues[0].layout.header.modules.pharma.links[page.slug]);
    assert.ok(catalogues[1].layout.header.modules.pharma.links[page.slug]);
  }
  const model = readFileSync("components/pharma/model.ts", "utf8");
  for (const match of model.matchAll(/(?:fail\(|return )"([a-z]+)"/g))
    keys.add("error." + match[1]);
  for (const key of keys) {
    assert.ok(key in english, `Missing EN ${key}`);
    assert.ok(key in bangla, `Missing BN ${key}`);
  }
  for (const [prefix, length] of [
    ["batch", 6],
    ["investigation", 4],
    ["fieldStage", 4],
    ["tenderStage", 4],
  ] as const)
    for (let i = 0; i < length; i++)
      assert.ok(
        english[`${prefix}.stage${i}`] && bangla[`${prefix}.stage${i}`],
      );
});

test("Pharma menu preserves Medical College and Hospital as the final modules", () => {
  const source = readFileSync("lib/apps-menu.ts", "utf8");
  assert.ok(
    source.indexOf('titleKey: "modules.pharma.title"') <
      source.indexOf('titleKey: "modules.medicalCollege.title"'),
  );
  assert.ok(
    source.indexOf('titleKey: "modules.medicalCollege.title"') <
      source.indexOf('titleKey: "modules.hospital.title"'),
  );
});
