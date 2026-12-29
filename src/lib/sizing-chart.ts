// The energy calculator's chart: what an element saves a month (a curve) against what it costs a month (a line), over its
// size. One SVG string for the build and for the browser - drawn at the width it is shown at, so its text never shrinks.
import { between, type SizePoint } from "../data/energy-sizing";

export interface ChartText {
  saving: string;
  cost: string;
  best: string;
  now: string;
  unit: string;
  perMonth: string;
  aria: string;
}
export const CHART_H = 360;
export const PAD = { left: 66, right: 26, top: 30, bottom: 48 };

const step = (max: number, n: number) => {
  const raw = max / n;
  const p = 10 ** Math.floor(Math.log10(raw));
  return ([1, 2, 2.5, 5, 10].find((k) => k * p >= raw) ?? 10) * p;
};

/** The scales of a drawn chart - the hover needs the same. */
export function scales(points: SizePoint[], width: number) {
  const xMax = points[points.length - 1].size;
  const top = Math.max(1, ...points.map((p) => Math.max(p.savingMonth, p.costMonth))) * 1.08;
  const x = (v: number) => PAD.left + (v / xMax) * (width - PAD.left - PAD.right);
  const y = (v: number) => CHART_H - PAD.bottom - (Math.max(0, v) / top) * (CHART_H - PAD.top - PAD.bottom);
  return { xMax, top, x, y };
}

export function chartSvg(points: SizePoint[], best: number, now: number, width: number, locale: string, t: ChartText): string {
  const { xMax, top, x, y } = scales(points, width);
  const nf = (v: number, d = 0) => v.toLocaleString(locale, { maximumFractionDigits: d });
  const r = (v: number) => Math.round(v * 10) / 10;
  const base = y(0);
  const line = (key: "savingMonth" | "costMonth") => points.map((p, i) => `${i ? "L" : "M"}${r(x(p.size))} ${r(y(p[key]))}`).join("");
  const sx = step(xMax, width < 520 ? 4 : 6);
  const sy = step(top, 5);
  let g = "";
  for (let v = 0; v <= top; v += sy) g += `<line class="grid" x1="${PAD.left}" x2="${width - PAD.right}" y1="${r(y(v))}" y2="${r(y(v))}"/><text x="${PAD.left - 8}" y="${r(y(v) + 4)}" text-anchor="end">${nf(v, 1)}</text>`;
  for (let v = 0; v <= xMax + 1e-9; v += sx) g += `<text x="${r(x(v))}" y="${base + 20}" text-anchor="middle">${nf(v, 2)}</text>`;
  const mark = (size: number, label: string, cls: string, ty: number, before = false) => {
    const px = x(size);
    const end = px > width * 0.72 || (before && px > label.length * 8);
    return `<line class="${cls}" x1="${r(px)}" x2="${r(px)}" y1="${ty + 6}" y2="${base}"/><text class="mark" x="${r(px + (end ? -6 : 6))}" y="${ty + 14}" text-anchor="${end ? "end" : "start"}">${label}</text>`;
  };
  const dot = (size: number, key: "savingMonth" | "costMonth", cls: string) => `<circle class="${cls}" cx="${r(x(size))}" cy="${r(y(between(points, size, key)))}" r="5"/>`;
  const shown = now > 0 && now <= xMax;
  return `<svg viewBox="0 0 ${width} ${CHART_H}" width="${width}" height="${CHART_H}" role="img" aria-label="${t.aria}">${g}
<text x="${PAD.left}" y="14">${t.perMonth}</text><text x="${width - PAD.right}" y="${CHART_H - 6}" text-anchor="end">${t.unit}</text>
<line class="axis" x1="${PAD.left}" x2="${width - PAD.right}" y1="${base}" y2="${base}"/>
${best > 0 ? mark(best, t.best, "best", PAD.top - 8) : ""}${shown ? mark(now, t.now, "now", PAD.top + 10, now < best) : ""}
<path class="cost" d="${line("costMonth")}"/><path class="saving" d="${line("savingMonth")}"/>
${shown ? dot(now, "costMonth", "dcost") + dot(now, "savingMonth", "dsaving") : ""}
<line class="cross" x1="0" x2="0" y1="${PAD.top}" y2="${base}" visibility="hidden"/></svg>`;
}


/** The crosshair and its figures over a drawn chart (the browser's). */
export function hoverChart(canvas: HTMLElement, tip: HTMLElement, points: () => SizePoint[], html: (size: number, saving: number, cost: number) => string) {
  canvas.addEventListener("pointermove", (ev) => {
    const svg = canvas.querySelector("svg");
    const p = points();
    if (!svg || p.length < 2) return;
    const rect = svg.getBoundingClientRect();
    const k = svg.viewBox.baseVal.width / rect.width;
    const sc = scales(p, svg.viewBox.baseVal.width);
    const at = Math.min(sc.xMax, Math.max(0, (((ev.clientX - rect.left) * k - PAD.left) / (sc.x(sc.xMax) - PAD.left)) * sc.xMax));
    const px = sc.x(at);
    const cross = svg.querySelector(".cross")!;
    cross.setAttribute("x1", String(px));
    cross.setAttribute("x2", String(px));
    cross.setAttribute("visibility", "visible");
    tip.innerHTML = html(at, between(p, at, "savingMonth"), between(p, at, "costMonth"));
    tip.hidden = false;
    const left = px / k;
    tip.style.left = `${left > rect.width / 2 ? left - tip.offsetWidth - 12 : left + 12}px`;
    tip.style.top = `${(CHART_H / k) * 0.42}px`;
  });
  canvas.addEventListener("pointerleave", () => {
    tip.hidden = true;
    canvas.querySelector(".cross")?.setAttribute("visibility", "hidden");
  });
}
