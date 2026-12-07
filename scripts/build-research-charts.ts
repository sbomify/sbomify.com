/* Branded, downloadable PNGs of every research chart, rendered at build time.
 *
 * Finds every {{< research-chart >}} in content/, draws it with the code the page uses
 * (assets/js/research-charts.js) in a server-side DOM, frames it with the sbomify logo, title, subtitle, legend,
 * source and the page's address, and writes assets/research-charts/<key>.png. The key is the first 12 hex digits
 * of the SHA-256 of the chart's JSON, which layouts/partials/research/chart-image.html computes too: that partial
 * publishes the PNG next to the page, puts the "Download this graph" button under the chart and lists the image
 * for search engines. Nothing here needs editing for a new chart.
 *
 * Colours come from the design tokens (_assets/css/tokens.css and the chart tokens on .research-body in
 * _assets/css/tailwind.css); type is Figtree, from the static TTFs in _assets/fonts/figtree-static (OFL).
 * The output is build output: git-ignored, rebuilt in CI before Hugo runs.
 *
 *   bun run build:charts      render the charts that changed, remove images no chart uses
 *   bun run watch:charts      the same, then again on every change
 */
import { createHash } from "crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, watch, writeFileSync } from "fs";
import { join } from "path";
import { parseHTML } from "linkedom";
import * as opentype from "opentype.js";
import { Resvg, initWasm } from "@resvg/resvg-wasm";

const OUT_DIR = "assets/research-charts";
const MANIFEST = join(OUT_DIR, "manifest.json");
const CONTENT_DIR = "content";
const CHART_JS = "assets/js/research-charts.js";
const TOKENS_CSS = "_assets/css/tokens.css";
const TAILWIND_CSS = "_assets/css/tailwind.css";
const RESEARCH_DATA = "data/research.yml";
const LOGO_SVG = "assets/images/site/logo-navy.svg";
const FONT_DIR = "_assets/fonts/figtree-static";
const WEIGHTS: Record<number, string> = { 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold" };
const CHART_RE = /\{\{<\s*research-chart\s*>\}\}([\s\S]*?)\{\{<\s*\/research-chart\s*>\}\}/g;

// Layout, in CSS pixels; the PNG is written at twice this size.
const OUT_W = 1200;
const PAD = 60;
const CW = OUT_W - 2 * PAD;
const CHART_W = 800; // the chart is drawn at about its width on the page, then scaled up to CW
const SCALE = 2;

type Chart = { key: string; inner: string; file: string; url: string; kicker: string; year: string };

const read = (p: string) => readFileSync(p, "utf8");
const sha = (s: string | Buffer) => createHash("sha256").update(s).digest("hex");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const plain = (s: string) => String(s ?? "").replace(/<[^>]+>/g, "").replace(/\*\*?|__?|`/g, "").trim();

/* ---------- design tokens ---------- */
function tokens(): Record<string, string> {
  const decl: Record<string, string> = {};
  const add = (css: string) => {
    for (const m of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) decl[m[1]] = m[2].trim();
  };
  add(read(TOKENS_CSS));
  const block = /\.ins \.research-body \{([^}]*)\}/.exec(read(TAILWIND_CSS));
  if (!block) throw new Error(`no ".ins .research-body" block in ${TAILWIND_CSS}`);
  add(block[1]);
  const resolve = (v: string, depth = 0): string =>
    depth > 10 ? v : v.replace(/var\((--[\w-]+)\)/g, (_, n) => resolve(decl[n] ?? "", depth + 1));
  // resvg wants the comma form of rgb(); the browser takes either.
  const legacy = (v: string) =>
    v.replace(/rgb\(\s*(\d+)\s+(\d+)\s+(\d+)\s*(?:\/\s*([\d.]+%?))?\s*\)/g, (_, r, g, b, a) =>
      a ? `rgba(${r},${g},${b},${a})` : `rgb(${r},${g},${b})`);
  const out: Record<string, string> = {};
  for (const k in decl) out[k] = legacy(resolve(decl[k]));
  return out;
}

/* ---------- type ---------- */
const fontFiles = Object.values(WEIGHTS).map((w) => readFileSync(join(FONT_DIR, `Figtree-${w}.ttf`)));
const fonts: Record<number, opentype.Font> = {};
Object.keys(WEIGHTS).forEach((w, i) => {
  const b = fontFiles[i];
  fonts[+w] = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
});
const measure = (t: string, size: number, weight = 400, track = 0) =>
  fonts[weight].getAdvanceWidth(t, size, { kerning: true }) + track * size * Math.max(0, t.length - 1);
function wrap(t: string, size: number, weight: number, maxW: number, track = 0): string[] {
  const lines: string[] = [];
  let cur = "";
  for (const word of t.split(/\s+/).filter(Boolean)) {
    const next = cur ? cur + " " + word : word;
    if (cur && measure(next, size, weight, track) > maxW) {
      lines.push(cur);
      cur = word;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}
function missingGlyphs(t: string): string[] {
  return [...new Set([...t])].filter((ch) => ch.trim() && fonts[400].charToGlyphIndex(ch) === 0);
}

/* ---------- the page's chart code, in a server-side DOM ---------- */
const TOK = tokens();
const { window, document } = parseHTML('<!doctype html><html><body><div class="research-body"></div></body></html>');
const g = globalThis as Record<string, unknown>;
g.window = window;
g.document = document;
g.getComputedStyle = () => ({ getPropertyValue: (n: string) => TOK[n] ?? "" });
(window as unknown as Record<string, unknown>).SBCHARTS_MANUAL = true;
new Function(read(CHART_JS))();
const SB = (window as unknown as { SBCharts: { render: (fig: Element, w: number) => void } }).SBCharts;

function drawChart(inner: string) {
  const body = document.querySelector(".research-body")!;
  body.innerHTML = '<figure class="sb-fig"><script type="application/json"></script><div class="sb-plot"></div></figure>';
  const fig = body.querySelector("figure")!;
  fig.querySelector("script")!.textContent = inner;
  SB.render(fig, CHART_W);
  const svg = fig.querySelector(".sb-plot svg");
  if (!svg) throw new Error("the chart code drew nothing");
  // Interaction-only marks: hit areas, the crosshair and hover dots.
  svg.querySelectorAll('[fill="transparent"], [opacity="0"]').forEach((n) => n.remove());
  const [, , w, h] = (svg.getAttribute("viewBox") || "").split(/\s+/).map(Number);
  const legend = [...fig.querySelectorAll(".sb-legend span")].map((sp) => ({
    name: sp.textContent || "",
    color: /background:\s*([^;"]+)/.exec(sp.querySelector("i")?.getAttribute("style") || "")?.[1]?.trim() || TOK["--context"],
  }));
  return { inner: svg.innerHTML, w, h, legend };
}

/* ---------- the branded frame ---------- */
const logo = (() => {
  const src = read(LOGO_SVG);
  const vb = /viewBox="([^"]+)"/.exec(src)![1];
  const [, , w, h] = vb.split(/\s+/).map(Number);
  return { body: src.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, ""), vb, ratio: w / h };
})();

function frame(c: Chart): string {
  const spec = JSON.parse(c.inner);
  const chart = drawChart(c.inner);
  const ink = TOK["--text"], ink2 = TOK["--text-2"], ink3 = TOK["--text-3"], line = TOK["--grid"];
  const out: string[] = [];
  const text = (x: number, y: number, s: string, size: number, weight: number, fill: string, extra = "") =>
    out.push(`<text x="${x}" y="${y.toFixed(1)}" font-size="${size}" font-weight="${weight}" fill="${fill}"${extra}>${esc(s)}</text>`);
  const block = (lines: string[], y: number, size: number, lh: number, weight: number, fill: string, extra = "") => {
    lines.forEach((l, i) => text(PAD, y + (i + 0.5) * size * lh + 0.35 * size, l, size, weight, fill, extra));
    return y + lines.length * size * lh;
  };
  const title = plain(spec.title), subtitle = plain(spec.subtitle || ""), source = plain(spec.source || "");
  for (const ch of missingGlyphs(title + subtitle + source + chart.legend.map((l) => l.name).join(""))) {
    console.warn(`  ${c.file}: "${ch}" is not in Figtree and will be missing from the PNG`);
  }

  // Header: logo, series.
  let y = PAD;
  const lh = 26;
  out.push(`<svg x="${PAD}" y="${y}" width="${(lh * logo.ratio).toFixed(1)}" height="${lh}" viewBox="${logo.vb}">${logo.body}</svg>`);
  text(OUT_W - PAD, y + 18, c.kicker.toUpperCase(), 13, 600, ink3, ' text-anchor="end" letter-spacing="1.6"');
  y += lh + 40;

  // Title and subtitle.
  y = block(wrap(title, 34, 700, CW, -0.015), y, 34, 1.18, 700, ink, ' letter-spacing="-0.5"');
  if (subtitle) y = block(wrap(subtitle, 19, 400, CW), y + 10, 19, 1.45, 400, ink2);

  // Legend, when the chart has one.
  if (chart.legend.length) {
    y += 20;
    let x = PAD;
    const rowH = 26;
    for (const it of chart.legend) {
      const w = 13 + 8 + measure(it.name, 16, 500);
      if (x > PAD && x + w > OUT_W - PAD) {
        x = PAD;
        y += rowH;
      }
      out.push(`<rect x="${x}" y="${(y + 6.5).toFixed(1)}" width="13" height="13" rx="3" fill="${it.color}"/>`);
      text(x + 21, y + 18, it.name, 16, 500, ink2);
      x += w + 24;
    }
    y += rowH;
  }

  // The chart, scaled to the frame.
  y += 22;
  const s = CW / chart.w, ch = chart.h * s;
  out.push(`<svg x="${PAD}" y="${y.toFixed(1)}" width="${CW}" height="${ch.toFixed(1)}" viewBox="0 0 ${chart.w} ${chart.h}" overflow="visible">${chart.inner}</svg>`);
  y += ch + 30;

  // Footer: source, address, credit.
  out.push(`<rect x="${PAD}" y="${y.toFixed(1)}" width="${CW}" height="1" fill="${line}"/>`);
  y += 18;
  if (source) y = block(wrap(source, 14, 400, CW), y, 14, 1.45, 400, ink3);
  y += 8;
  text(PAD, y + 16, c.url, 15, 600, ink);
  text(OUT_W - PAD, y + 16, `© ${c.year} sbomify`, 14, 400, ink3, ' text-anchor="end"');
  y += 22 + 48;

  const H = Math.ceil(y);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OUT_W}" height="${H}" viewBox="0 0 ${OUT_W} ${H}" font-family="Figtree">` +
    `<rect width="${OUT_W}" height="${H}" fill="${TOK["--white"]}"/>${out.join("")}</svg>`;
}

/* ---------- find the charts ---------- */
function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".md") ? [join(dir, e.name)] : []);
}
function charts(): Chart[] {
  const series = /^series:\s*(.+)$/m.exec(existsSync(RESEARCH_DATA) ? read(RESEARCH_DATA) : "")?.[1].trim() || "";
  const found: Chart[] = [];
  for (const file of walk(CONTENT_DIR)) {
    const src = read(file);
    if (!src.includes("research-chart")) continue;
    const fm = /^---\n([\s\S]*?)\n---/.exec(src)?.[1] || "";
    const field = (k: string) => new RegExp(`^${k}:\\s*"?([^"\\n]+)"?\\s*$`, "m").exec(fm)?.[1].trim() || "";
    const section = file.split("/")[1];
    const slug = field("slug");
    const isResearch = section === "research" && slug;
    for (const m of src.matchAll(CHART_RE)) {
      const inner = m[1].trim();
      found.push({
        key: sha(inner).slice(0, 12),
        inner,
        file,
        url: isResearch ? `sbomify.com/research/${slug}/` : "sbomify.com",
        kicker: isResearch && series ? `sbomify insights · ${series}` : "sbomify insights",
        year: (field("date") || new Date().toISOString()).slice(0, 4),
      });
    }
  }
  return found;
}

/* ---------- build ---------- */
let wasmReady = false;
async function build() {
  if (!wasmReady) {
    await initWasm(readFileSync(require.resolve("@resvg/resvg-wasm/index_bg.wasm")));
    wasmReady = true;
  }
  mkdirSync(OUT_DIR, { recursive: true });
  // Anything that changes how a chart looks re-renders it.
  const engine = sha([read(CHART_JS), JSON.stringify(TOK), read(LOGO_SVG), read(import.meta.path)].join("\0")).slice(0, 16);
  const manifest: Record<string, string> = existsSync(MANIFEST) ? JSON.parse(read(MANIFEST)) : {};
  const next: Record<string, string> = {};
  let rendered = 0, failed = 0;
  const list = charts();
  for (const c of list) {
    const want = sha([engine, c.inner, c.url, c.kicker, c.year].join("\0")).slice(0, 16);
    const png = join(OUT_DIR, `${c.key}.png`);
    if (manifest[c.key] === want && existsSync(png)) {
      next[c.key] = want;
      continue;
    }
    try {
      const svg = frame(c);
      const img = new Resvg(svg, {
        fitTo: { mode: "width", value: OUT_W * SCALE },
        font: { fontBuffers: fontFiles.map((b) => new Uint8Array(b)), defaultFontFamily: "Figtree", loadSystemFonts: false },
      }).render();
      writeFileSync(png + ".tmp", img.asPng());
      renameSync(png + ".tmp", png); // Hugo never sees a half-written file
      next[c.key] = want;
      rendered++;
      console.log(`  ${c.key}.png  ${img.width}×${img.height}  ${c.file}: ${plain(JSON.parse(c.inner).title)}`);
    } catch (e) {
      failed++;
      console.error(`  ${c.file}: chart ${c.key} failed: ${(e as Error).message}`);
    }
  }
  let removed = 0;
  for (const f of readdirSync(OUT_DIR)) {
    if (f.endsWith(".png") && !next[f.slice(0, -4)]) {
      unlinkSync(join(OUT_DIR, f));
      removed++;
    }
  }
  writeFileSync(MANIFEST, JSON.stringify(next, null, 1) + "\n");
  console.log(`research charts: ${list.length} found, ${rendered} rendered, ${removed} removed${failed ? `, ${failed} FAILED` : ""}`);
  return failed;
}

const failed = await build();
if (process.argv.includes("--watch")) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const again = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        Object.assign(TOK, tokens());
        new Function(read(CHART_JS))();
        Object.assign(SB, (window as unknown as { SBCharts: object }).SBCharts);
        build();
      } catch (e) {
        console.error(`research charts: ${(e as Error).message}`);
      }
    }, 300);
  };
  watch(CONTENT_DIR, { recursive: true }, (_, f) => f && f.endsWith(".md") && again());
  for (const f of [CHART_JS, TOKENS_CSS, TAILWIND_CSS, RESEARCH_DATA]) watch(f, again);
  console.log("research charts: watching for changes...");
} else if (failed) {
  process.exit(1);
}
