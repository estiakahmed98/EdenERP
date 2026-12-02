import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { parseDocument } from "htmlparser2";
import { findAll, findOne, textContent } from "domutils";
import render from "dom-serializer";
import { pharmaPages } from "../components/pharma/registry.ts";

// HTTP + server-render validation only. This never launches or controls a browser.
const origin = new URL(process.argv[2] || "http://localhost:3000");
if (!["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname))
  throw Error("Use the local development server.");
const output = path.resolve("docs/pharma/hero-v2");
await fs.mkdir(path.join(output, "assets"), { recursive: true });
const catalogues = Object.fromEntries(
  await Promise.all(
    ["en", "bn"].map(async (locale) => [
      locale,
      JSON.parse(await fs.readFile(`messages/${locale}.json`, "utf8")),
    ]),
  ),
);
const cssFiles = new Map();
const fontFiles = new Map();
const results = [];
const previews = [];
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
async function stylesheet(href) {
  if (cssFiles.has(href)) return cssFiles.get(href);
  const url = new URL(href, origin);
  if (url.origin !== origin.origin) throw Error("Unexpected stylesheet origin");
  const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw Error("Stylesheet failed: " + response.status);
  let css = await response.text();
  for (const match of [...css.matchAll(/url\((['"]?)([^)'"\s]+)\1\)/g)]) {
    const value = match[2];
    if (value.startsWith("data:") || value.startsWith("#")) continue;
    const asset = new URL(value, url);
    let replacement = asset.href;
    if (asset.origin === origin.origin && /\.(woff2?|ttf)$/.test(asset.pathname)) {
      if (!fontFiles.has(asset.href)) {
        const font = await fetch(asset, { signal: AbortSignal.timeout(60000) });
        if (!font.ok) throw Error("Font asset failed: " + font.status);
        const name = `font-${createHash("sha256").update(asset.href).digest("hex").slice(0, 12)}${path.extname(asset.pathname)}`;
        await fs.writeFile(path.join(output, "assets", name), Buffer.from(await font.arrayBuffer()));
        fontFiles.set(asset.href, name);
      }
      replacement = fontFiles.get(asset.href);
    }
    css = css.replaceAll(match[0], `url("${replacement}")`);
  }
  const filename = `assets/style-${cssFiles.size + 1}.css`;
  await fs.writeFile(path.join(output, filename), css);
  cssFiles.set(href, filename);
  return filename;
}
for (const locale of ["en", "bn"])
  for (const p of pharmaPages) {
    const url = new URL(`/${locale}/apps/pharma/${p.slug}`, origin);
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
      const html = await response.text();
      const doc = parseDocument(html);
      const section = findOne(
        (n) => n.attribs?.["data-pharma-hero"] === p.slug,
        doc.children,
      );
      if (!section) throw Error(`Hero missing (HTTP ${response.status})`);
      const headings = findAll((n) => n.name === "h1", section.children);
      const ctas = findAll(
        (n) => n.attribs?.["data-live-demo-cta"] === "true",
        section.children,
      );
      const explore = findOne(
        (n) => n.name === "a" && n.attribs.href === "#pharma-workspace",
        section.children,
      );
      const anchor = findOne(
        (n) => n.attribs?.id === "pharma-workspace",
        doc.children,
      );
      const expected = catalogues[locale].pages.pharmaApp.heroes.pages[
        p.slug
      ].headline.replace(/<\/?em>/g, "");
      const actual = headings[0] ? textContent(headings[0]) : "";
      const copy = textContent(section);
      const ok =
        response.status === 200 &&
        headings.length === 1 &&
        actual === expected &&
        ctas.length === 1 &&
        !!explore &&
        !!anchor &&
        !copy.includes("pages.pharmaApp.heroes.");
      results.push({
        slug: p.slug,
        locale,
        status: response.status,
        headings: headings.length,
        sharedDemoCtas: ctas.length,
        workspaceAnchor: !!anchor,
        localizedHeadline: actual === expected,
        ok,
      });
      if (!ok) console.log("FAIL", locale, p.slug);
      const links = findAll(
        (n) => n.name === "link" && n.attribs.rel === "stylesheet",
        doc.children,
      );
      const css = [];
      for (const link of links) css.push(await stylesheet(link.attribs.href));
      const inline = findAll((n) => n.name === "style", doc.children)
        .map((n) => render(n))
        .join("");
      const main = findOne(
        (n) => n.name === "main" && n.attribs?.["data-pharma-page"] === p.slug,
        doc.children,
      );
      const frame = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${css.map((href) => `<link rel="stylesheet" href="${href}">`).join("")}${inline}<style>body{margin:0}main{padding:24px 0!important;min-height:0!important}</style></head><body><main class="${escape(main?.attribs.class || "")}"><div class="${escape(section.parent?.attribs?.class || "")}">${render(section)}</div></main></body></html>`;
      previews.push({
        slug: p.slug,
        locale,
        title: catalogues[locale].pages.pharmaApp.pages[p.slug].title,
        url: url.href,
        frame,
      });
    } catch (error) {
      results.push({ slug: p.slug, locale, ok: false, error: error.message });
      console.log("FAIL", locale, p.slug, error.message);
    }
    if (results.length % 10 === 0)
      console.log("Server renders checked:", results.length);
  }
await fs.writeFile(
  path.join(output, "route-validation.json"),
  JSON.stringify(
    { kind: "HTTP and server-rendered markup; no browser execution", results },
    null,
    2,
  ),
);
const cards = previews
  .map(
    (p) =>
      `<article data-locale="${p.locale}" ${p.locale === "bn" ? "hidden" : ""}><header><h2>${escape(p.title)}</h2><a href="${escape(p.url)}" target="_blank" rel="noopener">Open page ↗</a></header><div class="viewport"><iframe title="${escape(p.title)} — ${p.locale}" sandbox="allow-same-origin" srcdoc="${escape(p.frame)}" loading="lazy"></iframe></div><footer>${escape(p.slug)} · ${p.locale.toUpperCase()} · Server-rendered preview</footer></article>`,
  )
  .join("\n");
await fs.writeFile(
  path.join(output, "contact-sheet.html"),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AdonERP Pharma — 29 Hero Code Review</title><style>body{margin:0;background:#f4f7fa;color:#14233b;font-family:system-ui,sans-serif}main{max-width:1700px;margin:auto;padding:32px}h1{font-size:27px;margin:0 0 12px}p{font-size:14px;line-height:1.7;max-width:90ch;color:#49617c}.controls{display:flex;gap:20px;flex-wrap:wrap;margin:25px 0;font-size:13px}label{display:flex;align-items:center;gap:10px}select{padding:8px;border:1px solid #cdd9e7;background:white;color:#14233b;border-radius:5px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}article{border:1px solid #d3deeb;border-radius:9px;background:white;overflow:hidden}article[hidden]{display:none}article>header{display:flex;justify-content:space-between;align-items:center;gap:15px;padding:14px 16px;border-bottom:1px solid #d3deeb}h2{font-size:13px;margin:0}a{color:#003180;font-size:11px;white-space:nowrap}.viewport{position:relative;overflow:hidden;background:white;height:360px}iframe{border:0;transform-origin:top left;position:absolute;top:0;left:0;background:white}article>footer{font-size:10px;line-height:1.5;color:#49617c;padding:12px 16px;border-top:1px solid #d3deeb}@media(max-width:1100px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){main{padding:20px}.grid{grid-template-columns:1fr}}</style></head><body><main><h1>AdonERP Pharma · 29 hero compositions</h1><p>This is a code-based review gallery built from actual server-rendered hero markup. It is <strong>not a screenshot contact sheet or completed browser visual QA</strong>. The previews have no React event handlers; use “Open page” for the working demo CTA and inspectors. Font assets are saved with these previews. Responsive and dark previews are provided for your own inspection.</p><div class="controls"><label>Language<select id="locale"><option value="en">English</option><option value="bn">বাংলা</option></select></label><label>Preview width<select id="width"><option>1440</option><option>1280</option><option>768</option><option>390</option></select></label><label>Theme<select id="theme"><option value="light">Light</option><option value="dark">Dark</option></select></label></div><div class="grid">${cards}</div><p>Generated from ${escape(origin.origin)}. No automated design score is assigned. See route-validation.json for the executed HTTP and server-render checks.</p></main><script>const controls={locale:document.querySelector('#locale'),width:document.querySelector('#width'),theme:document.querySelector('#theme')};function layout(){const width=Number(controls.width.value);document.querySelectorAll('article').forEach(card=>{card.hidden=card.dataset.locale!==controls.locale.value;if(card.hidden)return;const frame=card.querySelector('iframe');const scale=Math.min(1,card.clientWidth/width);frame.style.width=width+'px';const previewHeight=Math.min(620,1450*scale);frame.style.height=(previewHeight/scale)+'px';frame.style.transform='scale('+scale+')';card.querySelector('.viewport').style.height=Math.min(620,1450*scale)+'px';try{frame.contentDocument?.documentElement.classList.toggle('dark',controls.theme.value==='dark')}catch{}})}Object.values(controls).forEach(c=>c.addEventListener('change',layout));document.querySelectorAll('iframe').forEach(f=>f.addEventListener('load',layout));window.addEventListener('resize',layout);layout();</script></body></html>`,
);
console.log(
  JSON.stringify({
    total: results.length,
    passed: results.filter((r) => r.ok).length,
    gallery: path.join(output, "contact-sheet.html"),
  }),
);
if (results.some((r) => !r.ok)) process.exitCode = 1;
