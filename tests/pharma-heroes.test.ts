import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import ts from "typescript";
import postcss from "postcss";
import { parse } from "@formatjs/icu-messageformat-parser";
import { pharmaPages } from "../components/pharma/registry.ts";
import { routing } from "../i18n/routing.ts";
const dir = "components/pharma/heroes";
const sourceFiles = readdirSync(dir)
  .filter((f) => f.endsWith(".tsx"))
  .map((file) => ({
    file,
    ast: ts.createSourceFile(
      file,
      readFileSync(`${dir}/${file}`, "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    ),
  }));
function walk(node: ts.Node, visit: (node: ts.Node) => void) {
  visit(node);
  ts.forEachChild(node, (child) => walk(child, visit));
}
const catalogues = routing.locales.map(locale => ({
  locale,
  heroes: JSON.parse(readFileSync(`messages/${locale}.json`, "utf8")).pages.pharmaApp.heroes,
}));
function value(obj: Record<string, unknown>, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>(
      (v, key) =>
        v && typeof v === "object"
          ? (v as Record<string, unknown>)[key]
          : undefined,
      obj,
    );
}

test("Pharma hero registry covers every route exactly once, using dedicated named compositions", () => {
  const registry = sourceFiles.find((f) => f.file === "index.tsx")!;
  let properties: readonly ts.ObjectLiteralElementLike[] = [];
  walk(registry.ast, (node) => {
    if (
      ts.isVariableDeclaration(node) &&
      node.name.getText(registry.ast) === "pharmaHeroes"
    ) {
      const init = node.initializer;
      assert.ok(
        init &&
          ts.isSatisfiesExpression(init) &&
          ts.isObjectLiteralExpression(init.expression),
      );
      properties = init.expression.properties;
    }
  });
  const entries = properties.map((p) => {
    assert.ok(ts.isPropertyAssignment(p));
    return [
      p.name.getText(registry.ast).replaceAll('"', ""),
      p.initializer.getText(registry.ast),
    ];
  });
  assert.deepEqual(
    entries.map((e) => e[0]).sort(),
    pharmaPages.map((p) => p.slug).sort(),
  );
  assert.equal(new Set(entries.map((e) => e[1])).size, 29);
  for (const [slug, name] of entries) {
    const f = sourceFiles.find((f) =>
      f.ast.statements.some(
        (n) => ts.isFunctionDeclaration(n) && n.name?.text === name,
      ),
    );
    assert.ok(f, `${name} is implemented`);
    const fn = f.ast.statements.find(
      (n) => ts.isFunctionDeclaration(n) && n.name?.text === name,
    )!;
    let frames = 0,
      intros = 0,
      actions = 0;
    walk(fn, (n) => {
      if (ts.isJsxOpeningElement(n) && n.tagName.getText(f.ast) === "Frame") {
        frames++;
        const attr = n.attributes.properties.find(
          (p) => ts.isJsxAttribute(p) && p.name.getText(f.ast) === "slug",
        );
        assert.ok(
          attr &&
            ts.isJsxAttribute(attr) &&
            attr.initializer &&
            ts.isStringLiteral(attr.initializer),
        );
        assert.equal(attr.initializer.text, slug);
      }
      if (
        ts.isJsxSelfClosingElement(n) &&
        n.tagName.getText(f.ast) === "Actions"
      )
        actions++;
      if (ts.isJsxSelfClosingElement(n) && n.tagName.getText(f.ast) === "Intro")
        intros++;
    });
    assert.equal(frames, 1, slug);
    assert.equal(intros, 1, slug);
    assert.equal(actions, 1, slug);
  }
});

test("Hero copy resolves in every supported locale, rich emphasis is valid, and no visible English is hardcoded", () => {
  for (const { locale: name, heroes: locale } of catalogues) {
    assert.ok(locale, `${name}: missing heroes`);
    for (const p of pharmaPages)
      for (const field of ["headline", "description", "visual", "note"]) {
        const text = locale.pages[p.slug][field];
        assert.ok(text.trim(), `${name}.${p.slug}.${field}`);
        assert.doesNotMatch(text, /\?{3,}|\uFFFD/);
        parse(text);
      }
  }
  for (const { file, ast } of sourceFiles)
    walk(ast, (node) => {
      if (
        ts.isCallExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === "h" &&
        node.arguments[0] &&
        ts.isStringLiteral(node.arguments[0])
      ) {
        const key = node.arguments[0].text;
        for (const { locale, heroes } of catalogues)
          assert.equal(typeof value(heroes, key), "string", `${locale} ${file}:${key}`);
      }
      if (ts.isJsxText(node) && /[a-zA-Z]/.test(node.text)) {
        const text = node.text.trim();
        assert.ok(
          ["AdonERP", "BDT", "R / S"].includes(text),
          `${file}: untranslated JSX ${text}`,
        );
      }
    });
});

test("Every hero style exists and responsive/reduced-motion rules are present", () => {
  const css = readFileSync(`${dir}/heroes.module.css`, "utf8");
  const root = postcss.parse(css);
  const selectors = new Set<string>();
  root.walkRules((rule) => {
    for (const m of rule.selector.matchAll(/\.([a-zA-Z_][\w-]*)/g))
      selectors.add(m[1]);
  });
  for (const { file, ast } of sourceFiles)
    walk(ast, (n) => {
      if (
        ts.isPropertyAccessExpression(n) &&
        ts.isIdentifier(n.expression) &&
        n.expression.text === "s"
      )
        assert.ok(
          selectors.has(n.name.text),
          `${file}: missing CSS ${n.name.text}`,
        );
    });
  for (const i of [0, 1, 2, 3]) assert.ok(selectors.has("loopNode" + i));
  const conditions: string[] = [];
  root.walkAtRules("media", (rule) => {
    conditions.push(rule.params);
  });
  for (const width of ["1100", "800", "480"])
    assert.ok(conditions.some((c) => c.includes(width)));
  assert.ok(conditions.some((c) => c.includes("prefers-reduced-motion")));
});

test("Hero previews preserve shared CTA and cannot mutate regulated records", () => {
  const parts = readFileSync(`${dir}/parts.tsx`, "utf8");
  assert.ok(parts.includes("<LiveDemoButton"));
  assert.ok(parts.includes('href="#pharma-workspace"'));
  const experience = readFileSync("components/pharma/experience.tsx", "utf8");
  assert.ok(experience.includes('id="pharma-workspace"'));
  assert.equal((experience.match(/<h1\b/g) || []).length, 0);
  for (const { file, ast } of sourceFiles)
    walk(ast, (node) => {
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression))
        assert.ok(
          !["run", "execute", "fetch", "setRole", "reset"].includes(
            node.expression.text,
          ),
          `${file}: hero mutates application state`,
        );
    });
});
