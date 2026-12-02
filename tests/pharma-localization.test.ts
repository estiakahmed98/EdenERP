import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import ts from "typescript";
import { parse } from "@formatjs/icu-messageformat-parser";
import { initialState, requiredChecks } from "../components/pharma/model.ts";
import { pharmaPages } from "../components/pharma/registry.ts";
import { routing } from "../i18n/routing.ts";
import { mergeMessages } from "../i18n/messages.ts";
import { nepaliDigits, nepaliNumber, nepaliTimestamp } from "../components/pharma/format.ts";

type Messages = { [key: string]: string | Messages };
const files = routing.locales.map((locale) => ({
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
const english = flatten(catalogues[0].pages.pharmaApp);
test("Nepali dates use native digits and timestamps retain the Dhaka business timezone", () => {
  assert.equal(nepaliNumber(1234567.89), "१२,३४,५६७.८९");
  assert.equal(nepaliNumber(0.75, true), "७५%");
  assert.equal(nepaliDigits("2027-08-31"), "२०२७-०८-३१");
  assert.equal(nepaliTimestamp("2026-12-01T20:30:00Z"), "२०२६-१२-०२ ०२:३०");
});
const translations = catalogues.map((catalogue, index) => ({
  locale: files[index].locale,
  messages: flatten(catalogue.pages.pharmaApp),
  menu: flatten(catalogue.layout.header.modules.pharma),
}));

test("Missing Pharma translations never fall back to English, even with missing ancestors", () => {
  const fallback = {
    pages: { pharmaApp: { ui: { save: "Save", cancel: "Cancel" } }, other: { title: "Other" } },
    layout: { header: { modules: { pharma: { title: "Pharma" }, other: { title: "Other" } } } },
  };
  for (const partial of [{}, { pages: {} }, { pages: { pharmaApp: {} } }]) {
    const merged = mergeMessages(fallback, partial);
    assert.deepEqual(merged.pages.pharmaApp, {});
    assert.deepEqual(merged.layout.header.modules.pharma, {});
    assert.equal(merged.pages.other.title, "Other");
  }
  const merged = mergeMessages(fallback, { pages: { pharmaApp: { ui: { save: "সংরক্ষণ" } } } });
  assert.deepEqual(merged.pages.pharmaApp, { ui: { save: "সংরক্ষণ" } });
});

test("Pharma JSON has no duplicate properties and full key parity in every supported locale", () => {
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
  for (const { locale, messages, menu } of translations) {
    assert.deepEqual(
      Object.keys(messages).sort(), Object.keys(english).sort(), locale,
    );
    assert.deepEqual(
      Object.keys(menu).sort(), Object.keys(translations[0].menu).sort(), locale,
    );
  }
});

test("Pharma ICU messages parse and retain the same placeholders", () => {
  for (const [key, value] of Object.entries(english)) {
    assert.ok(value.trim());
    function args(nodes: ReturnType<typeof parse>): string[] {
      return nodes.flatMap((node) => {
        if (node.type === 0 || node.type === 7) return [];
        const children =
          "options" in node
            ? Object.values(node.options).flatMap((option) => args(option.value))
            : "children" in node
              ? args(node.children)
              : [];
        return [String(node.type) + ":" + node.value, ...children];
      }).sort();
    }
    for (const { locale, messages } of translations) {
      assert.ok(messages[key].trim(), `${locale}.${key} is empty`);
      assert.deepEqual(
        args(parse(value)), args(parse(messages[key])), `${locale}.${key}`,
      );
    }
  }
});

test("Pharma translations are localized and navigation uses the translated page titles", () => {
  const technicalLabels = new Set(["A–Z", "Z–A", "GMP CAPA", "Pharma"]);
  for (const { locale, messages, menu } of translations) {
    assert.equal(menu.title, messages["ui.pharma"], locale);
    for (const page of pharmaPages) {
      assert.equal(
        menu[`links.${page.slug}`],
        messages[`pages.${page.slug}.title`],
        `${locale}.${page.slug}`,
      );
    }
    if (locale === "en") continue;
    for (const [key, value] of Object.entries(messages)) {
      assert.ok(!/\?{3,}|\uFFFD/.test(value), `${locale}.${key} has corrupted text`);
      if (technicalLabels.has(value)) continue;
      assert.notEqual(value, english[key], `${locale}.${key} still uses English`);
    }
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
    for (const { locale, menu } of translations)
      assert.ok(menu[`links.${page.slug}`], `${locale}.${page.slug}`);
  }
  const model = readFileSync("components/pharma/model.ts", "utf8");
  for (const match of model.matchAll(/(?:fail\(|return )"([a-z]+)"/g))
    keys.add("error." + match[1]);
  for (const key of keys) {
    for (const { locale, messages } of translations)
      assert.ok(key in messages, `Missing ${locale} ${key}`);
  }
  for (const [prefix, length] of [
    ["batch", 6],
    ["investigation", 4],
    ["fieldStage", 4],
    ["tenderStage", 4],
  ] as const)
    for (let i = 0; i < length; i++)
      for (const { locale, messages } of translations)
        assert.ok(
          messages[`${prefix}.stage${i}`], `${locale}.${prefix}.stage${i}`,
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
