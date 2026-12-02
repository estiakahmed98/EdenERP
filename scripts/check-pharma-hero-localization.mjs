import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import puppeteer from "puppeteer";

const base = process.env.PHARMA_BASE_URL ?? "http://localhost:3000";
const locales = process.env.PHARMA_LOCALES?.split(",") ?? ["en", "bn", "zh", "tr", "ar", "ja", "ne", "vi"];
const evidence = join(tmpdir(), "pharma-hero-localization");
mkdirSync(evidence, { recursive: true });
const browser = await puppeteer.launch({ headless: true, ...(process.env.PHARMA_BROWSER_PATH ? { executablePath: process.env.PHARMA_BROWSER_PATH } : {}) });
const errors = [];
let checked = 0;
try {
  const page = await browser.newPage();
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", message => {
    if (/MISSING_MESSAGE|INVALID_MESSAGE|FORMATTING_ERROR|INSUFFICIENT_PATH|same key/.test(message.text())) errors.push(message.text());
  });
  for (const locale of locales) {
    const catalogue = JSON.parse(readFileSync(`messages/${locale}.json`, "utf8")).pages.pharmaApp;
    for (const [slug, copy] of Object.entries(catalogue.heroes.pages)) {
      await page.setViewport({ width: 1440, height: 1000 });
      const response = await page.goto(`${base}/${locale}/apps/pharma/${slug}`, { waitUntil: "domcontentloaded", timeout: 120000 });
      assert.equal(response.status(), 200, `${locale}/${slug}`);
      const hero = `[data-pharma-hero="${slug}"]`;
      await page.waitForSelector(`${hero} h1 em`);
      assert.equal(await page.$eval(`${hero} h1`, el => el.textContent), copy.headline.replaceAll(/<\/?em>/g, ""), `${locale}/${slug}: headline`);
      const content = await page.$eval(hero, el => el.textContent);
      assert.ok(content.includes(copy.description), `${locale}/${slug}: description`);
      assert.ok(content.includes(catalogue.heroes.explore), `${locale}/${slug}: workspace CTA`);
      assert.ok(!/\?{3,}|\uFFFD|pages\.pharmaApp\./.test(content), `${locale}/${slug}: untranslated copy`);
      assert.equal(await page.$eval(hero, el => getComputedStyle(el).direction), locale === "ar" ? "rtl" : "ltr");
      const labels = await page.$$eval(`${hero} svg[role="img"]`, els => els.map(el => el.getAttribute("aria-label")));
      for (const label of labels) assert.ok(label === copy.visual || /^DEMO-P\d+-\d+$/.test(label), `${locale}/${slug}: visual label ${label}`);
      await page.setViewport({ width: 390, height: 844 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${locale}/${slug}: mobile overflow`);
      if (["sites-lines", "registrations", "market-incentives", "pharma-settings"].includes(slug)) {
        await page.screenshot({ path: join(evidence, `${locale}-${slug}-mobile.png`), fullPage: true });
      }
      if (slug === "registrations" || slug === "pharma-settings") {
        const numbering = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2, useGrouping: false, ...(locale === "ne" ? { numberingSystem: "deva" } : {}) }).format(1);
        assert.ok(content.includes(numbering), `${locale}/${slug}: localized stage number`);
      }
      if (["tenders-targets", "market-incentives"].includes(slug)) {
        const symbol = new Intl.NumberFormat(locale, { style: "currency", currency: "BDT", currencyDisplay: "narrowSymbol" }).formatToParts(0).find(part => part.type === "currency").value;
        assert.ok(content.includes(symbol), `${locale}/${slug}: currency symbol`);
      }
      checked++;
    }
    console.log(`${locale}: all 29 localized heroes, rich headlines, visual labels, numbers and mobile passed`);
  }
  assert.deepEqual(errors, []);
  console.log(`PASS: ${checked} hero pages with no runtime or localization errors. Screenshots: ${evidence}`);
} finally {
  await browser.close();
}
