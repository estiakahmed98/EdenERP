import assert from "node:assert/strict";
import { readFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import puppeteer from "puppeteer";
import { initialState } from "../components/pharma/model.ts";
import { nepaliDigits } from "../components/pharma/format.ts";

// Run against the existing dev server: node scripts/check-pharma-browser.mjs
const base = process.env.PHARMA_BASE_URL ?? "http://localhost:3000";
const smoke = process.argv.includes("--smoke");
const locales = process.env.PHARMA_LOCALES?.split(",") ?? ["en", "bn", "zh", "tr", "ar", "ja", "ne", "vi"];
const total = locales.length * (smoke ? 1 : 29);
const evidence = join(tmpdir(), "eden-pharma-localization");
mkdirSync(evidence, { recursive: true });
const browser = await puppeteer.launch({
  headless: true,
  ...(process.env.PHARMA_BROWSER_PATH ? { executablePath: process.env.PHARMA_BROWSER_PATH } : {}),
});
let checked = 0;
const errors = [];
const seed = initialState();
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000 });
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => {
    if (/MISSING_MESSAGE|INVALID_MESSAGE|FORMATTING_ERROR/.test(message.text()) && /pharma/i.test(message.text()))
      errors.push(message.text());
  });
  for (const locale of locales) {
    const catalogue = JSON.parse(readFileSync(`messages/${locale}.json`, "utf8"));
    const messages = catalogue.pages.pharmaApp;
    const dir = locale === "ar" ? "rtl" : "ltr";
    for (const [slug, copy] of Object.entries(messages.pages)) {
      if (smoke && slug !== "sites-lines") continue;
      const href = `/${locale}/apps/pharma/${slug}`;
      const navigated = new URL(page.url()).pathname.startsWith(`/${locale}/`) &&
        await page.evaluate((href) => {
          const link = [...document.querySelectorAll('[data-pharma-page] a')].findLast((link) => link.getAttribute("href") === href);
          if (!link) return false;
          link.click();
          return true;
        }, href);
      if (!navigated) {
        const response = await page.goto(`${base}${href}`, { waitUntil: "domcontentloaded", timeout: 120000 });
        assert.equal(response.status(), 200, `${locale}/${slug}`);
      }
      await page.waitForSelector(`[data-pharma-page="${slug}"] [data-pharma-workspace] h2`, { timeout: 30000 });
      await page.waitForFunction((locale) => document.documentElement.lang === locale, {}, locale);
      assert.equal(await page.$eval("[data-pharma-page] h1", (el) => el.textContent), copy.title);
      assert.ok((await page.title()).includes(copy.title));
      assert.equal(await page.$eval("[data-pharma-page]", (el) => getComputedStyle(el).direction), dir);
      const content = await page.$eval("[data-pharma-page]", (el) => el.textContent);
      assert.ok(!content.includes("pages.pharmaApp."), `${locale}/${slug}: untranslated key`);
      assert.ok(content.includes(copy.description), `${locale}/${slug}: description`);
      const create = await page.evaluateHandle((label) => [...document.querySelectorAll("[data-pharma-page] button")].find((button) => button.textContent.trim() === label), messages.ui.create);
      const button = create.asElement();
      if (button) {
        await page.waitForFunction((button) => typeof button.onclick === "function", {}, button);
        await button.click();
        await page.waitForSelector('[role="dialog"]');
        assert.equal(await page.$eval('[role="dialog"]', (el) => getComputedStyle(el).direction), dir);
        assert.equal(await page.$eval('[role="dialog"]', (el) => el.lang), locale);
        assert.equal(await page.$eval('[role="dialog"] h2', (el) => el.textContent), messages.ui.create);
        // Browser validation must use the selected app language, regardless of OS language.
        const validation = await page.$eval('[role="dialog"] input', (el) => { el.reportValidity(); return el.validationMessage; });
        assert.equal(validation, messages.error.input, `${locale}/${slug}: validation`);
        if (slug === "sites-lines") await page.screenshot({ path: join(evidence, `${locale}-dialog.png`) });
        await page.keyboard.press("Escape");
        await page.waitForSelector('[role="dialog"]', { hidden: true });
      }
      await create.dispose();
      if (slug === "environment-calibration") {
        const records = seed.records.filter((record) => record.kind === slug);
        const record = records.find((record) => ["draft", "quarantined"].includes(record.phase)) ?? records[0];
        const date = record.fields.date;
        const expected = locale === "ne" ? nepaliDigits(date) : new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
        assert.ok(content.includes(expected), `${locale}: localized date ${expected}`);
      }
      if (slug === "master-formulas") {
        const records = seed.records.filter((record) => record.kind === slug);
        const record = records.find((record) => ["draft", "quarantined"].includes(record.phase)) ?? records[0];
        const expected = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 }).format(record.fields.componentA / 100);
        assert.ok(content.includes(expected), `${locale}: localized percentage ${expected}`);
      }
      if (slug === "sites-lines") {
        const formatted = new Intl.NumberFormat(locale).format(1000);
        assert.ok(content.includes(formatted), `${locale}: localized quantity`);
        await page.screenshot({ path: join(evidence, `${locale}-desktop.png`) });
        await page.setViewport({ width: 390, height: 844 });
        assert.ok(await page.$eval('[data-pharma-page]', (el) => el.scrollWidth <= el.clientWidth + 1), `${locale}: mobile overflow`);
        await page.screenshot({ path: join(evidence, `${locale}-mobile.png`), fullPage: true });
        await page.setViewport({ width: 1440, height: 1000 });
        // Exercise translated empty states and success notices without touching a backend.
        await page.evaluate((label) => {
          const summary = [...document.querySelectorAll('[data-pharma-page] summary')].find((el) => el.textContent === label);
          summary.parentElement.open = true;
        }, messages.ui.records);
        await page.type('[data-pharma-page] input[type="search"]', "NO-MATCH-LOCALIZATION");
        await page.waitForFunction((empty) => document.querySelector('[data-pharma-workspace]').textContent.includes(empty), {}, messages.ui.empty);
        await page.$eval('[data-pharma-page] input[type="search"]', (input) => { input.select(); });
        await page.keyboard.press("Backspace");
        await page.evaluate((label) => [...document.querySelectorAll('[data-pharma-page] button')].find((el) => el.textContent.trim() === label).click(), messages.ui.create);
        await page.waitForSelector('[role="dialog"]');
        await page.type('[role="dialog"] input', "DEMO-LOCALIZATION");
        assert.ok(await page.$eval('[role="dialog"]', (el, label) => el.textContent.includes(label), messages.ui.chooseFile));
        await page.click('[role="dialog"] button[type="submit"]');
        await page.waitForSelector('[role="dialog"]', { hidden: true });
        await page.waitForFunction((saved) => [...document.querySelectorAll('[data-pharma-page] [role="status"]')].some((el) => el.textContent === saved), {}, messages.ui.saved);
      }
      checked++;
      if (checked % 10 === 0) console.log(`Checked ${checked}/${total} pages`);
    }
    console.log(`${locale}: ${smoke ? "interaction smoke checks" : "all 29 workspaces and available create dialogs"} passed`);
  }
  assert.deepEqual(errors, []);
  console.log(`PASS: ${checked} pages. Screenshots: ${evidence}`);
} finally {
  await browser.close();
}
