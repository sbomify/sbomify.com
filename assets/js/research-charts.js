/* Research charts: dependency-free SVG charts with hover tooltips.
 *
 * Loaded only on /research/ pages (layouts/research/single.html). The research-chart shortcode renders each figure
 * with its caption, its spec as JSON, an empty .sb-plot sized to the chart, and the data as a table, so the
 * page reads without JavaScript and in its Markdown copy. This script draws the chart into .sb-plot.
 *
 * The same code renders the branded, downloadable PNG of every chart at build time
 * (scripts/build-research-charts.ts, run with window.SBCHARTS_MANUAL set), so the image and the page always match.
 * The shortcode puts that PNG in .sb-plot as .sb-static for readers and crawlers without JavaScript; it is hidden
 * once the chart is drawn.
 *
 * Types (all take "format": int | k | pct (0..1) | pct1 | x | dec1 | dec2, "height"):
 *   line      x[], series[{name, values[], highlight?, context?, dashed?, color?}], area?, annotations[{x, label}]
 *   column    x[], series[{name, values[], color?}], stacked?, normalize? (100% stacks), highlightX?
 *   hbar      rows[{label, value, highlight?, ghost?, note?}], ghostLabel?, valueLabel?
 *   dumbbell  rows[{label, a, b}], aLabel, bLabel
 *   heatmap   x[], y[], values[y][x] (null = blank), diverging? (centre = "mid", default 1), cellFormat?
 *   waffle    total (default 100), parts[{label, value, color?}]
 * Colours are chart tokens set on .research-body in _assets/css/tailwind.css (--s1..--s8, --context, --navy...),
 * never hex: a spec's "color" names a token ("--s2").
 */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const root = document.querySelector(".research-body") || document.documentElement;
  const tok = (v) => getComputedStyle(root).getPropertyValue(v).trim();
  const col = (c) => (c && c.startsWith("--") ? tok(c) : c);
  const pal = () => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => tok("--s" + i));

  function fmt(f, v) {
    if (v === null || v === undefined || Number.isNaN(v)) return "–";
    switch (f) {
      case "pct": return (v * 100).toFixed(v * 100 >= 10 || v === 0 ? 0 : 1) + "%";
      case "pct1": return (v * 100).toFixed(1) + "%";
      case "x": return (v >= 10 ? v.toFixed(0) : v.toFixed(1)) + "×";
      case "dec1": return v.toFixed(1);
      case "dec2": return v.toFixed(2);
      case "k": return Math.abs(v) >= 1e6 ? (v / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : Math.abs(v) >= 1e4 ? Math.round(v / 1e3) + "K" : Math.abs(v) >= 1e3 ? (v / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : String(Math.round(v));
      default: return Math.round(v).toLocaleString("en-GB");
    }
  }
  function axisFmt(f, v, max) {
    if (f === "pct" || f === "pct1") return Math.round(v * 100) + "%";
    if (f === "x") return v + "×";
    if (f === "dec1" || f === "dec2") return String(+v.toFixed(2));
    return max >= 10000 ? fmt("k", v) : fmt("int", v);
  }
  function nice(max, n) {
    if (max <= 0) return { step: 1, top: 1 };
    const raw = max / (n || 4), mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw);
    return { step, top: Math.ceil(max / step - 1e-9) * step };
  }
  function el(tag, attrs, parent, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  const textW = (s, px) => String(s).length * (px || 12) * 0.56;
  function barPath(x, y, w, h, horizontal, r) {
    // 4px rounded data-end, square at the baseline
    r = Math.max(0, Math.min(r === undefined ? 4 : r, horizontal ? h / 2 : w / 2, horizontal ? w : h));
    if (w <= 0 || h <= 0) return "";
    if (horizontal) return `M${x},${y}h${w - r}a${r},${r} 0 0 1 ${r},${r}v${h - 2 * r}a${r},${r} 0 0 1 ${-r},${r}h${-(w - r)}z`;
    return `M${x},${y + h}v${-(h - r)}a${r},${r} 0 0 1 ${r},${-r}h${w - 2 * r}a${r},${r} 0 0 1 ${r},${r}v${h - r}z`;
  }
  function monthLabel(s) {
    const m = /^(\d{4})-(\d{2})/.exec(String(s));
    if (!m) return String(s);
    return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m[2] - 1] + " " + m[1].slice(2);
  }

  /* ---------- tooltip ---------- */
  function tipper(plot) {
    const tip = document.createElement("div");
    tip.className = "sb-tip";
    plot.appendChild(tip);
    return {
      show(html, x, y) {
        tip.innerHTML = html;
        tip.style.opacity = 1;
        const pw = plot.clientWidth, tw = tip.offsetWidth;
        let left = x + 14;
        if (left + tw > pw) left = x - tw - 14;
        tip.style.left = Math.max(0, left) + "px";
        tip.style.top = Math.max(0, y - tip.offsetHeight - 10) + "px";
      },
      hide() { tip.style.opacity = 0; },
    };
  }
  const sw = (c) => `<i style="background:${c}"></i>`;
  function svgXY(svg, evt) {
    const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
    return { x: ((evt.clientX - r.left) * vb.width) / r.width, y: ((evt.clientY - r.top) * vb.height) / r.height, sx: r.width / vb.width, px: evt.clientX - r.left, py: evt.clientY - r.top };
  }
  function legend(fig, plot, items) {
    if (items.length < 2) return;
    const lg = document.createElement("div");
    lg.className = "sb-legend";
    lg.innerHTML = items.map((it) => `<span>${sw(it.color)}${it.name}</span>`).join("");
    fig.insertBefore(lg, plot);
  }
  function grid(svg, L, R, T, B, W, H, top, step, f) {
    const g = el("g", {}, svg);
    for (let v = 0; v <= top + 1e-9; v += step) {
      const y = T + (H - T - B) * (1 - v / top);
      el("line", { x1: L, x2: W - R, y1: y, y2: y, stroke: tok("--grid"), "stroke-width": 1 }, g);
      el("text", { x: L - 8, y: y + 4, "text-anchor": "end", "font-size": 11.5, fill: tok("--text-3") }, g, axisFmt(f, +v.toFixed(10), top));
    }
  }
  function xTicks(svg, xs, xpos, y, maxTicks) {
    const n = xs.length, every = Math.max(1, Math.ceil(n / (maxTicks || 8)));
    xs.forEach((x, i) => {
      if (i % every && i !== n - 1) return;
      if (i !== n - 1 && n - 1 - i < every / 2 && i % every === 0 && i !== 0) return;
      el("text", { x: xpos(i), y, "text-anchor": "middle", "font-size": 11.5, fill: tok("--text-3") }, svg, monthLabel(x));
    });
  }

  /* ---------- line ---------- */
  function line(fig, plot, s, W) {
    const H = s.height || 320, P = pal(), f = s.format || "int";
    const ser = s.series.map((d, i) => ({ ...d, color: col(d.color) || (s.series.length === 1 && !d.highlight ? tok("--s1") : d.highlight ? tok("--s2") : d.context ? tok("--context") : P[i % 8]) }));
    if (ser.length > 1 && !s.series.some((d) => d.highlight)) ser.forEach((d, i) => (d.color = s.series[i].color || P[i % 8]));
    legend(fig, plot, ser);
    const all = ser.flatMap((d) => d.values).filter((v) => v !== null);
    const { step, top } = nice(s.yMax || Math.max(...all), 4);
    const endLabels = ser.length <= 4;
    const L = Math.max(36, textW(axisFmt(f, top, top), 11.5) + 14), R = endLabels ? Math.min(140, 16 + Math.max(...ser.map((d) => textW(fmt(f, d.values[d.values.length - 1]) + "  " + (ser.length > 1 ? d.name : ""), 12)))) : 16, T = s.annotations ? 26 : 10, B = 28;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, plot);
    grid(svg, L, R, T, B, W, H, top, step, f);
    const n = s.x.length, xp = (i) => L + ((W - L - R) * i) / Math.max(1, n - 1), yp = (v) => T + (H - T - B) * (1 - v / top);
    (s.annotations || []).forEach((a) => {
      const i = s.x.indexOf(a.x);
      if (i < 0) return;
      el("line", { x1: xp(i), x2: xp(i), y1: T - 4, y2: H - B, stroke: tok("--navy-40"), "stroke-width": 1 }, svg);
      el("text", { x: xp(i) + (i > n * 0.7 ? -6 : 6), y: T - 10, "text-anchor": i > n * 0.7 ? "end" : "start", "font-size": 11.5, "font-weight": 600, fill: tok("--text-2") }, svg, a.label);
    });
    xTicks(svg, s.x, xp, H - 8, Math.floor((W - L - R) / 70));
    const placed = [];
    ser.forEach((d) => {
      const pts = d.values.map((v, i) => (v === null ? null : [xp(i), yp(v)]));
      const segs = [];
      let cur = [];
      pts.forEach((p) => (p ? cur.push(p) : cur.length && (segs.push(cur), (cur = []))));
      if (cur.length) segs.push(cur);
      segs.forEach((sg) => {
        const dpath = "M" + sg.map((p) => p.join(",")).join("L");
        if (s.area && ser.length <= 2) el("path", { d: dpath + `L${sg[sg.length - 1][0]},${yp(0)}L${sg[0][0]},${yp(0)}z`, fill: d.color, opacity: 0.1 }, svg);
        el("path", { d: dpath, fill: "none", stroke: d.color, "stroke-width": d.highlight ? 2.5 : 2, "stroke-linejoin": "round", "stroke-linecap": "round", "stroke-dasharray": d.dashed ? "5 4" : null }, svg);
      });
      const li = d.values.length - 1 - [...d.values].reverse().findIndex((v) => v !== null);
      if (li >= 0 && li < d.values.length) {
        el("circle", { cx: xp(li), cy: yp(d.values[li]), r: 4, fill: d.color, stroke: tok("--white"), "stroke-width": 2 }, svg);
        if (endLabels) {
          let y = yp(d.values[li]) + 4;
          while (placed.some((p) => Math.abs(p - y) < 14)) y += 14;
          placed.push(y);
          el("text", { x: xp(li) + 9, y, "font-size": 12, "font-weight": 700, fill: tok("--text") }, svg, fmt(f, d.values[li]) + (ser.length > 1 ? "  " + d.name : ""));
        }
      }
    });
    const cross = el("line", { y1: T, y2: H - B, stroke: tok("--navy-40"), "stroke-width": 1, opacity: 0 }, svg);
    const dots = ser.map((d) => el("circle", { r: 4.5, fill: d.color, stroke: tok("--white"), "stroke-width": 2, opacity: 0 }, svg));
    const hit = el("rect", { x: L, y: T, width: W - L - R, height: H - T - B, fill: "transparent" }, svg);
    const tp = tipper(plot);
    hit.addEventListener("mousemove", (e) => {
      const p = svgXY(svg, e), i = Math.max(0, Math.min(n - 1, Math.round(((p.x - L) / (W - L - R)) * (n - 1))));
      cross.setAttribute("x1", xp(i)); cross.setAttribute("x2", xp(i)); cross.setAttribute("opacity", 1);
      ser.forEach((d, k) => { const v = d.values[i]; dots[k].setAttribute("opacity", v === null ? 0 : 1); if (v !== null) { dots[k].setAttribute("cx", xp(i)); dots[k].setAttribute("cy", yp(v)); } });
      tp.show(`<b>${monthLabel(s.x[i])}</b><br>` + ser.map((d) => `${sw(d.color)}${ser.length > 1 ? d.name + ": " : ""}<b>${fmt(f, d.values[i])}</b>`).join("<br>"), xp(i) * p.sx, p.py);
    });
    hit.addEventListener("mouseleave", () => { tp.hide(); cross.setAttribute("opacity", 0); dots.forEach((d) => d.setAttribute("opacity", 0)); });
  }

  /* ---------- column (single, stacked, 100%) ---------- */
  function column(fig, plot, s, W) {
    const H = s.height || 300, P = pal(), f = s.normalize ? "pct" : s.format || "int";
    const ser = s.series.map((d, i) => ({ ...d, color: col(d.color) || (s.series.length === 1 ? tok("--s1") : P[i % 8]) }));
    legend(fig, plot, ser);
    const n = s.x.length;
    const totals = s.x.map((_, i) => ser.reduce((a, d) => a + (d.values[i] || 0), 0));
    const val = (d, i) => (s.normalize ? (d.values[i] || 0) / (totals[i] || 1) : d.values[i] || 0);
    const max = s.normalize ? 1 : s.stacked ? Math.max(...totals) : Math.max(...ser.flatMap((d) => d.values));
    const { step, top } = s.normalize ? { step: 0.25, top: 1 } : nice(max, 4);
    const L = Math.max(36, textW(axisFmt(f, top, top), 11.5) + 14), R = 10, T = 18, B = 28;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, plot);
    grid(svg, L, R, T, B, W, H, top, step, f);
    const band = (W - L - R) / n, groups = s.stacked || s.normalize ? 1 : ser.length;
    const bw = Math.max(2, Math.min(24, (band * 0.72) / groups)), yp = (v) => T + (H - T - B) * (1 - v / top);
    const xc = (i) => L + band * (i + 0.5);
    xTicks(svg, s.x, xc, H - 8, Math.floor((W - L - R) / 64));
    const hl = new Set(s.highlightX || []);
    const tp = tipper(plot);
    s.x.forEach((x, i) => {
      const g = el("g", {}, svg);
      let acc = 0;
      ser.forEach((d, k) => {
        const v = val(d, i);
        let color = d.color;
        if (ser.length === 1 && hl.size) color = hl.has(x) ? tok("--s2") : tok("--context");
        if (s.stacked || s.normalize) {
          const y0 = yp(acc), y1 = yp(acc + v), isTop = k === ser.length - 1 || ser.slice(k + 1).every((o) => !val(o, i));
          const h = y0 - y1 - (acc > 0 ? 2 : 0);
          if (h > 0.3) el("path", { d: isTop ? barPath(xc(i) - bw / 2, y1, bw, h, false) : `M${xc(i) - bw / 2},${y1}h${bw}v${h}h${-bw}z`, fill: color }, g);
          acc += v;
        } else {
          const x0 = xc(i) - (bw * groups) / 2 + k * bw + (groups > 1 ? 1 : 0), w = groups > 1 ? bw - 2 : bw;
          el("path", { d: barPath(x0, yp(v), w, yp(0) - yp(v), false), fill: color }, g);
        }
      });
      if (s.labelLast && i === n - 1) el("text", { x: xc(i), y: yp(s.stacked ? totals[i] : ser[0].values[i]) - 6, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: tok("--text") }, svg, fmt(f, s.stacked ? totals[i] : ser[0].values[i]));
      const hit = el("rect", { x: L + band * i, y: T, width: band, height: H - T - B, fill: "transparent" }, svg);
      hit.addEventListener("mousemove", (e) => {
        const p = svgXY(svg, e);
        const rows = ser.map((d) => `${sw(d.color)}${ser.length > 1 ? d.name + ": " : ""}<b>${fmt(f, val(d, i))}</b>${s.normalize ? ` <span style="opacity:.7">(${fmt("int", d.values[i] || 0)})</span>` : ""}`);
        if ((s.stacked || s.normalize) && ser.length > 1) rows.reverse().push(`Total: <b>${fmt("int", totals[i])}</b>`);
        tp.show(`<b>${monthLabel(x)}</b><br>` + rows.join("<br>"), p.px, p.py);
        g.style.opacity = 0.85;
      });
      hit.addEventListener("mouseleave", () => { tp.hide(); g.style.opacity = 1; });
    });
  }

  /* ---------- horizontal bar ---------- */
  function hbar(fig, plot, s, W) {
    const f = s.format || "int", rows = s.rows, rowH = 30, T = 6, B = s.ghostLabel ? 4 : 4;
    const H = T + B + rows.length * rowH;
    const anyHl = rows.some((r) => r.highlight);
    const base = s.color ? tok(s.color) : anyHl ? tok("--navy-60") : tok("--s1");
    if (s.ghostLabel) legend(fig, plot, [{ name: s.valueLabel || "Value", color: base }, { name: s.ghostLabel, color: tok("--navy") }]);
    const max = Math.max(...rows.map((r) => Math.max(r.value, r.ghost || 0)));
    const L = Math.min(W * 0.42, Math.max(...rows.map((r) => textW(r.label, 13))) + 14), R = Math.max(...rows.map((r) => textW(fmt(f, r.value) + (r.note ? "  " + r.note : ""), 12.5))) + 14;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, plot);
    const xs = (v) => ((W - L - R) * v) / (max || 1);
    const tp = tipper(plot);
    rows.forEach((r, i) => {
      const y = T + i * rowH, bh = 18, by = y + (rowH - bh) / 2, g = el("g", {}, svg);
      el("text", { x: L - 10, y: y + rowH / 2 + 4.5, "text-anchor": "end", "font-size": 13, "font-weight": r.highlight ? 700 : 500, fill: tok("--text") }, g, r.label);
      el("path", { d: barPath(L, by, xs(r.value), bh, true), fill: r.highlight ? tok("--s2") : base }, g);
      if (r.ghost !== undefined && r.ghost !== null) {
        if (r.ghost > r.value) el("rect", { x: L + xs(r.value), y: by + bh / 2 - 1, width: xs(r.ghost) - xs(r.value), height: 2, fill: tok("--navy-20") }, g);
        el("rect", { x: L + xs(r.ghost) - 1.5, y: by - 3, width: 3, height: bh + 6, rx: 1.5, fill: tok("--navy"), stroke: tok("--white"), "stroke-width": 1 }, g);
      }
      el("text", { x: L + xs(Math.max(r.value, r.ghost || 0)) + 7, y: y + rowH / 2 + 4.5, "font-size": 12.5, "font-weight": 700, fill: tok("--text") }, g, fmt(f, r.value) + (r.note ? "  " : ""));
      if (r.note) el("text", { x: L + xs(Math.max(r.value, r.ghost || 0)) + 7 + textW(fmt(f, r.value) + "  ", 12.5), y: y + rowH / 2 + 4.5, "font-size": 12, fill: tok("--text-3") }, g, r.note);
      const hit = el("rect", { x: 0, y, width: W, height: rowH, fill: "transparent" }, svg);
      hit.addEventListener("mousemove", (e) => { const p = svgXY(svg, e); g.style.opacity = 0.85; tp.show(`<b>${r.label}</b><br>${s.valueLabel || "Value"}: <b>${fmt(f, r.value)}</b>` + (r.ghost !== undefined ? `<br>${s.ghostLabel || "Before"}: <b>${fmt(f, r.ghost)}</b>` : "") + (r.tip ? `<br>${r.tip}` : ""), p.px, p.py); });
      hit.addEventListener("mouseleave", () => { tp.hide(); g.style.opacity = 1; });
    });
  }

  /* ---------- dumbbell ---------- */
  function dumbbell(fig, plot, s, W) {
    const f = s.format || "pct", rows = s.rows, rowH = 30, T = 8, B = 26, H = T + B + rows.length * rowH;
    const ca = tok("--navy-40"), cb = tok(s.bColor || "--s2");
    legend(fig, plot, [{ name: s.aLabel, color: ca }, { name: s.bLabel, color: cb }]);
    const max = s.max || Math.max(...rows.flatMap((r) => [r.a, r.b]));
    const { step, top } = nice(max, 4);
    const L = Math.min(W * 0.4, Math.max(...rows.map((r) => textW(r.label, 13))) + 14) + 44, R = 56;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, plot);
    const xs = (v) => L + ((W - L - R) * v) / top;
    for (let v = 0; v <= top + 1e-9; v += step) {
      el("line", { x1: xs(v), x2: xs(v), y1: T, y2: H - B, stroke: tok("--grid") }, svg);
      el("text", { x: xs(v), y: H - 8, "text-anchor": "middle", "font-size": 11.5, fill: tok("--text-3") }, svg, axisFmt(f, +v.toFixed(10), top));
    }
    const tp = tipper(plot);
    rows.forEach((r, i) => {
      const y = T + i * rowH + rowH / 2, g = el("g", {}, svg);
      el("text", { x: L - 54, y: y + 4.5, "text-anchor": "end", "font-size": 13, "font-weight": r.highlight ? 700 : 500, fill: tok("--text") }, g, r.label);
      el("line", { x1: xs(r.a), x2: xs(r.b), y1: y, y2: y, stroke: tok("--navy-20"), "stroke-width": 3, "stroke-linecap": "round" }, g);
      el("circle", { cx: xs(r.a), cy: y, r: 5, fill: ca, stroke: tok("--white"), "stroke-width": 2 }, g);
      el("circle", { cx: xs(r.b), cy: y, r: 6, fill: cb, stroke: tok("--white"), "stroke-width": 2 }, g);
      const right = r.b >= r.a;
      el("text", { x: xs(r.b) + (right ? 11 : -11), y: y + 4.5, "text-anchor": right ? "start" : "end", "font-size": 12.5, "font-weight": 700, fill: tok("--text") }, g, fmt(f, r.b));
      const hit = el("rect", { x: 0, y: y - rowH / 2, width: W, height: rowH, fill: "transparent" }, svg);
      hit.addEventListener("mousemove", (e) => { const p = svgXY(svg, e); tp.show(`<b>${r.label}</b><br>${sw(ca)}${s.aLabel}: <b>${fmt(f, r.a)}</b><br>${sw(cb)}${s.bLabel}: <b>${fmt(f, r.b)}</b>` + (r.tip ? `<br>${r.tip}` : ""), p.px, p.py); });
      hit.addEventListener("mouseleave", () => tp.hide());
    });
  }

  /* ---------- heatmap ---------- */
  function mix(a, b, t) {
    const pa = tok(a).match(/\d+/g).map(Number), pb = tok(b).match(/\d+/g).map(Number);
    return "rgb(" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",") + ")";
  }
  const L0 = (s, W) => Math.min(W * 0.34, Math.max(...s.y.map((r) => textW(r, 12.5))) + 12);
  function heatmap(fig, plot, s, W) {
    const f = s.format || "pct", cf = s.cellFormat || f, nx = s.x.length, ny = s.y.length;
    const L = Math.min(W * 0.34, Math.max(...s.y.map((r) => textW(r, 12.5))) + 12), T = s.x.some((x) => textW(x, 11.5) > (W - L0(s, W) - 4) / s.x.length - 6) ? Math.max(72, 18 + 0.6 * Math.max(...s.x.map((x) => textW(x, 11.5)))) : 28, cw = (W - L - (s.x.some((x) => textW(x, 11.5) > (W - L0(s, W) - 4) / s.x.length - 6) ? 0.8 * Math.max(...s.x.map((x) => textW(x, 11.5))) : 4)) / nx, ch = Math.max(24, Math.min(34, cw * 0.8)), H = T + ny * ch + 4;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, plot);
    const vals = s.values.flat().filter((v) => v !== null && v !== undefined);
    const lo = s.min !== undefined ? s.min : Math.min(...vals), hi = s.max !== undefined ? s.max : Math.max(...vals), mid = s.mid !== undefined ? s.mid : 1;
    const color = (v) => {
      if (s.diverging) {
        const lg = (x) => Math.log(Math.max(x, 1e-6) / mid), span = Math.max(Math.abs(lg(lo)), Math.abs(lg(hi))) || 1, t = Math.max(-1, Math.min(1, lg(v) / span));
        return t >= 0 ? mix("--div-mid", "--div-pos", t) : mix("--div-mid", "--div-neg", -t);
      }
      const t = (v - lo) / (hi - lo || 1);
      return mix("--heat-lo", "--heat-hi", Math.pow(t, 0.8));
    };
    const rot = s.x.some((x) => textW(x, 11.5) > cw - 6);
    s.x.forEach((x, j) => {
      const tx = L + cw * (j + 0.5);
      el("text", { x: rot ? tx - 4 : tx, y: T - 8, "text-anchor": rot ? "start" : "middle", "font-size": 11.5, "font-weight": 600, fill: tok("--text-2"), transform: rot ? `rotate(-35 ${tx - 4} ${T - 8})` : null }, svg, x);
    });
    const tp = tipper(plot);
    s.y.forEach((y, i) => {
      el("text", { x: L - 8, y: T + ch * i + ch / 2 + 4, "text-anchor": "end", "font-size": 12.5, fill: tok("--text") }, svg, y);
      s.x.forEach((x, j) => {
        const v = s.values[i][j];
        if (v === null || v === undefined) return;
        const c = color(v), rx = L + cw * j + 1, ry = T + ch * i + 1;
        const r = el("rect", { x: rx, y: ry, width: cw - 2, height: ch - 2, rx: 3, fill: c }, svg);
        const lum = (() => { const m = c.match(/\d+/g).map(Number); return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255; })();
        if (cw > textW(fmt(cf, v), 11) + 8) el("text", { x: rx + (cw - 2) / 2, y: ry + (ch - 2) / 2 + 4, "text-anchor": "middle", "font-size": 11, "font-weight": 600, fill: lum < 0.55 ? tok("--white") : tok("--text"), "pointer-events": "none" }, svg, fmt(cf, v));
        r.addEventListener("mousemove", (e) => { const p = svgXY(svg, e); tp.show(`<b>${y}</b> × <b>${x}</b><br>${s.valueLabel || "Value"}: <b>${fmt(f, v)}</b>` + (s.tips ? `<br>${s.tips[i][j] || ""}` : ""), p.px, p.py); });
        r.addEventListener("mouseleave", () => tp.hide());
      });
    });
  }

  /* ---------- waffle ---------- */
  function waffle(fig, plot, s, W) {
    const total = s.total || 100, cols = s.cols || 20, rows = Math.ceil(total / cols), P = pal();
    const parts = s.parts.map((p, i) => ({ ...p, color: p.color ? tok(p.color) : i === 0 ? tok("--s2") : P[(i + 1) % 8] }));
    legend(fig, plot, [...parts.map((p) => ({ name: p.label, color: p.color })), { name: s.restLabel || "Everything else", color: tok("--navy-10") }]);
    const gap = 4, cell = Math.min(28, (W - gap * (cols - 1)) / cols), H = rows * (cell + gap);
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, plot);
    const owner = [];
    parts.forEach((p) => { for (let k = 0; k < Math.round(p.value); k++) owner.push(p); });
    const tp = tipper(plot);
    for (let k = 0; k < total; k++) {
      const p = owner[k], r = el("rect", { x: (k % cols) * (cell + gap), y: Math.floor(k / cols) * (cell + gap), width: cell, height: cell, rx: 4, fill: p ? p.color : tok("--navy-10") }, svg);
      r.addEventListener("mousemove", (e) => { const q = svgXY(svg, e); tp.show(p ? `${sw(p.color)}<b>${p.label}</b>: ${fmt(s.format || "int", p.value)} of ${total}` : `${s.restLabel || "Everything else"}`, q.px, q.py); });
      r.addEventListener("mouseleave", () => tp.hide());
    }
  }

  const TYPES = { line, column, hbar, dumbbell, heatmap, waffle };
  function render(fig, width) {
    const sc = fig.querySelector('script[type="application/json"]');
    const plot = fig.querySelector(".sb-plot");
    if (!sc || !plot) return;
    let s;
    try { s = JSON.parse(sc.textContent); } catch (e) { return; }
    fig.querySelectorAll(".sb-legend,.sb-tip").forEach((n) => n.remove());
    plot.querySelectorAll(":scope > :not(.sb-static)").forEach((n) => n.remove());
    const W = width || Math.max(320, Math.round(plot.clientWidth || 720));
    (TYPES[s.type] || line)(fig, plot, s, W);
    const svg = plot.querySelector(":scope > svg");
    if (svg && s.title) svg.setAttribute("aria-label", "Chart: " + s.title);
    plot.style.minHeight = "";
    fig.classList.add("is-drawn");
  }
  function renderAll() { document.querySelectorAll("figure.sb-fig").forEach((fig) => render(fig)); }
  window.SBCharts = { renderAll, render, fmt };
  if (window.SBCHARTS_MANUAL) return;
  let lastW = 0, timer;
  window.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(() => { if (Math.abs(window.innerWidth - lastW) > 40) { lastW = window.innerWidth; renderAll(); } }, 150); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { lastW = window.innerWidth; renderAll(); });
  else { lastW = window.innerWidth; renderAll(); }
})();
