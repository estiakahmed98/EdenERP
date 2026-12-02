import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import puppeteer from "puppeteer";

const base = process.env.INDUSTRY_BASE_URL ?? "http://localhost:3000";
const locales = process.env.INDUSTRY_LOCALES?.split(",") ?? ["en", "bn", "ar", "zh", "tr", "ja", "ne", "vi"];
const routes = [
  "pharma", "pharma/core-medicine-systems",
  ...["allopathic-pharmaceuticals", "homeopathic-medicine", "ayurvedic-medicine", "unani-medicine", "veterinary-animal-pharma"].map(s => `pharma/${s}`),
  "freight-forwarding",
  ...["rmg-textiles", "agro-frozen-food", "pharmaceuticals-healthcare", "leather-footwear", "infrastructure-heavy-machinery", "electronics-auto-fmcg", "ecommerce-cross-border", "chemicals-dangerous-goods"].map(s => `freight-forwarding/${s}`),
];
const evidence = join(tmpdir(), "industry-redesign");
const theme = process.env.INDUSTRY_THEME;
const suffix = theme ? `-${theme}` : "";
mkdirSync(evidence, { recursive: true });
const browser = await puppeteer.launch({ headless: true, ...(process.env.INDUSTRY_BROWSER_PATH ? { executablePath: process.env.INDUSTRY_BROWSER_PATH } : {}) });
const errors = [], signatures = [];
try {
  const page = await browser.newPage();
  if (theme) await page.evaluateOnNewDocument(theme => localStorage.setItem("theme", theme), theme);
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", message => {
    if (/same key|MISSING_MESSAGE|INVALID_MESSAGE|FORMATTING_ERROR|INSUFFICIENT_PATH/.test(message.text())) errors.push(message.text());
  });
  for (const locale of locales) {
    for (const route of routes) {
      await page.setViewport({ width: 1440, height: 1000 });
      const path = `/${locale}/industries/${route}`;
      const response = await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 120000 });
      assert.equal(response.status(), 200, path);
      await page.waitForSelector("main[data-industry-design]");
      assert.ok(await page.$eval("main h1", el => el.textContent.trim().length) > 0);
      assert.ok(await page.$$eval("main > section", els => els.length) >= 3, `${path}: sections`);
      assert.ok(!/\?{3,}|\uFFFD|pages\.industryDesign|layout\.header\.menu/.test(await page.$eval("main", el => el.textContent)), `${path}: copy`);
      assert.equal(await page.$eval('link[rel="canonical"]', el => new URL(el.href).pathname), path);
      if (locale === "en") {
        signatures.push(await page.$eval("main", el => [el.dataset.hero, el.dataset.focus, el.dataset.flow].join(":")));
        await page.screenshot({ path: join(evidence, route.replaceAll("/", "-") + suffix + "-desktop.png"), fullPage: true });
      }
      await page.setViewport({ width: 390, height: 844 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${path}: mobile overflow`);
      if (locale === "en" || (locale === "ar" && route.endsWith("agro-frozen-food")) || (locale === "bn" && route.endsWith("core-medicine-systems"))) {
        await page.screenshot({ path: join(evidence, locale + "-" + route.replaceAll("/", "-") + suffix + "-mobile.png"), fullPage: true });
      }
    }
    console.log(`${locale}: all ${routes.length} designs, 3+ sections, translations, metadata and mobile passed`);
  }
  if (locales.includes("en")) assert.equal(new Set(signatures).size, routes.length, "Distinct page compositions");
  await page.setViewport({ width: 1440, height: 1000 });
  await page.goto(base + "/en/industries/pharma", { waitUntil: "networkidle2" });
  await page.evaluate(() => [...document.querySelectorAll("header button")].find(button => button.textContent.trim() === "Industries").click());
  await page.waitForSelector('a[href="/en/industries/pharma/core-medicine-systems"]');
  await page.click('a[href="/en/industries/pharma/core-medicine-systems"]');
  await page.waitForSelector('main[data-industry-design="core-overview"]');
  await page.click("main [data-live-demo-cta]");
  await page.waitForSelector('[role="dialog"]');
  assert.deepEqual(errors, []);
  console.log(`PASS: ${locales.length * routes.length} localized pages, menu navigation, unique keys and demo dialog. Screenshots: ${evidence}`);
} finally {
  await browser.close();
}
