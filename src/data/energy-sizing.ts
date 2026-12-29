// The energy system's calculator (/energy-sizing/): a year of real hours - the day-ahead price (SMARD, DE-LU), the sun
// and the wind (Open-Meteo, Kassel) - run against a site's consumption with its connection, panels, turbines and
// batteries. The batteries follow the same method as the Energy Ledger's plan (nexus-edge energy-ledger/plan.ts): dynamic
// programming over the state of charge, coarser (an hour, 40 steps) so that a browser does a year in some tens of
// milliseconds. The data - public/data/energy-year.json.

export interface YearData {
  start: number; // ms, a Monday 00:00 in Berlin
  price: number[]; // EUR/MWh, hourly
  pv: number[]; // W per kWp
  wind: number[]; // 0.1 m/s at 100 m
  temp: number[]; // 0.1 C at 2 m (the heating calculator)
}

export const PROFILES = ["workshop", "office", "shop", "constant", "home"] as const;
export type Profile = (typeof PROFILES)[number];
export type Tariff = "market" | "fixed";
export const ELEMENTS = ["pv", "wind", "battery"] as const;
export type Element = (typeof ELEMENTS)[number];

export interface SizingInputs {
  // the consumption
  profile: Profile;
  dailyKwh: number; // the year's average
  // the grid
  tariff: Tariff;
  extraCt: number; // market: what is added to the exchange price, ct/kWh
  buyCt: number; // fixed: the price, ct/kWh
  sellCt: number; // fixed: the feed-in price, ct/kWh
  importKw: number | null; // the connection's limits, null - none
  exportKw: number | null;
  demandEurKw: number; // the yearly charge per kW of the highest import, 0 - none
  // the panels
  pvCount: number;
  pvW: number; // one panel
  pvEurKwp: number;
  pvYears: number;
  // the turbines
  windCount: number;
  windKw: number; // one turbine
  windHubM: number;
  windEurKw: number;
  windYears: number;
  // the batteries
  batteryCount: number;
  batteryKwh: number; // one battery
  batteryKw: number;
  batteryEurKwh: number;
  batteryYears: number;
}

const workshop: SizingInputs = {
  profile: "workshop", dailyKwh: 3700,
  tariff: "market", extraCt: 17.5, buyCt: 28, sellCt: 7, importKw: 250, exportKw: 450, demandEurKw: 0,
  pvCount: 800, pvW: 420, pvEurKwp: 900, pvYears: 25,
  windCount: 4, windKw: 95, windHubM: 37, windEurKw: 4000, windYears: 20,
  batteryCount: 4, batteryKwh: 67, batteryKw: 60, batteryEurKwh: 430, batteryYears: 15,
};
export const PRESETS = {
  workshop,
  office: {
    ...workshop, profile: "office", dailyKwh: 400, tariff: "fixed", importKw: 100, exportKw: 100,
    pvCount: 140, pvW: 430, pvEurKwp: 1050, windCount: 0, windKw: 10, windHubM: 20, windEurKw: 5000,
    batteryCount: 2, batteryKwh: 15, batteryKw: 7.5, batteryEurKwh: 450,
  },
  home: {
    ...workshop, profile: "home", dailyKwh: 12, tariff: "fixed", extraCt: 20, buyCt: 35, sellCt: 7.8, importKw: 30, exportKw: 30,
    pvCount: 22, pvW: 440, pvEurKwp: 1400, windCount: 0, windKw: 3.7, windHubM: 12, windEurKw: 5000,
    batteryCount: 1, batteryKwh: 7, batteryKw: 3.5, batteryEurKwh: 600,
  },
} satisfies Record<string, SizingInputs>;
export type PresetKey = keyof typeof PRESETS;

// a plan knows neither the weather nor the consumption for sure: on the demo's log (55 days, Nov-Dec 2026) the
// forecasts' errors took about a fifth of what the same batteries would have saved with perfect knowledge
export const ACHIEVED = 0.8;
// the yearly upkeep, a share of the purchase: service, insurance, repairs
export const UPKEEP: Record<Element, number> = { pv: 0.02, wind: 0.03, battery: 0 };
const USABLE = 0.9; // of the capacity
const EFFICIENCY = 0.97; // one way
const WEAR_CT = 3; // a cycle that brings less isn't worth the ageing (not a cost here - the purchase price holds it)
const STEPS = 40;
const OVER_CT = 100_000;
// the turbine's curve and the wind's fall towards the ground
const CUT_IN = 3;
const RATED = 12;
const CUT_OUT = 25;
const SHEAR = 0.22;

/** What an element adds: kWp, kW, kWh. */
export const sizeOf = (x: SizingInputs, e: Element) =>
  e === "pv" ? (x.pvCount * x.pvW) / 1000 : e === "wind" ? x.windCount * x.windKw : x.batteryCount * x.batteryKwh;
export const unitOf = (x: SizingInputs, e: Element) => (e === "pv" ? x.pvW / 1000 : e === "wind" ? x.windKw : x.batteryKwh);
const priceOf = (x: SizingInputs, e: Element) => (e === "pv" ? x.pvEurKwp : e === "wind" ? x.windEurKw : x.batteryEurKwh);
const yearsOf = (x: SizingInputs, e: Element) => Math.max(1, e === "pv" ? x.pvYears : e === "wind" ? x.windYears : x.batteryYears);
/** An element's purchase spread over its years, with its upkeep, EUR a month. */
const costMonthOf = (x: SizingInputs, e: Element, size: number) => size * priceOf(x, e) * (1 / yearsOf(x, e) + UPKEEP[e]) / 12;
const withSize = (x: SizingInputs, e: Element, size: number): SizingInputs => {
  const count = unitOf(x, e) > 0 ? size / unitOf(x, e) : 0;
  return e === "pv" ? { ...x, pvCount: count } : e === "wind" ? { ...x, windCount: count } : { ...x, batteryCount: count };
};

/** The hour's share of the consumption - workday or not. */
function weight(profile: Profile, hour: number, day: number): number {
  const weekend = day >= 5;
  const within = (a: number, b: number) => hour >= a && hour < b;
  switch (profile) {
    case "workshop": return within(7, 19) ? (weekend ? 55 : 150) : 35;
    case "office": return within(8, 18) && !weekend ? 100 : 20;
    case "shop": return within(8, 20) && day !== 6 ? 100 : 40;
    case "constant": return 1;
    case "home": return within(6, 9) ? 90 : within(17, 23) ? 130 : within(9, 17) ? (weekend ? 80 : 50) : 30;
  }
}

interface Series { load: Float64Array; gen: Float64Array; buy: Float64Array; sell: Float64Array }

function seriesOf(d: YearData, x: SizingInputs): Series {
  const n = d.price.length;
  const s: Series = { load: new Float64Array(n), gen: new Float64Array(n), buy: new Float64Array(n), sell: new Float64Array(n) };
  let sum = 0;
  for (let i = 0; i < n; i++) sum += s.load[i] = weight(x.profile, i % 24, Math.floor(i / 24) % 7);
  const k = (x.dailyKwh * n) / 24 / sum;
  const kwp = sizeOf(x, "pv");
  const rated = sizeOf(x, "wind");
  const fall = (Math.max(5, x.windHubM) / 100) ** SHEAR;
  for (let i = 0; i < n; i++) {
    s.load[i] *= k;
    const v = (d.wind[i] / 10) * fall;
    const turning = v < CUT_IN || v > CUT_OUT ? 0 : Math.min(1, (v ** 3 - CUT_IN ** 3) / (RATED ** 3 - CUT_IN ** 3));
    s.gen[i] = (d.pv[i] / 1000) * kwp + turning * rated;
    const spot = d.price[i] / 10;
    s.buy[i] = x.tariff === "market" ? spot + x.extraCt : x.buyCt;
    s.sell[i] = x.tariff === "market" ? Math.max(0, spot) : x.sellCt;
  }
  return s;
}

interface Run { eur: number; peakKw: number; importKwh: number; curtailedKwh: number; overHours: number; dischargedKwh: number }

/** The year; a battery keeps the import under `capKw` where it can and never charges over it. */
function run(s: Series, x: SizingInputs, capKw: number): Run {
  const n = s.load.length;
  const kwh = sizeOf(x, "battery");
  const kwMax = x.batteryCount * x.batteryKw;
  const step = (kwh * USABLE) / STEPS;
  const move = kwh > 0 && kwMax > 0 ? Math.max(1, Math.min(STEPS, Math.floor(kwMax / step + 1e-9))) : 0;
  const W = STEPS + 1;
  const out = x.exportKw ?? Infinity;
  const money = (g: number, i: number) => (g > 0 ? g * s.buy[i] : Math.max(g, -out) * s.sell[i]);
  const choice = new Uint8Array(move ? n * W : 0);
  if (move) {
    let next = new Float64Array(W);
    let cur = new Float64Array(W);
    const cost = new Float64Array(2 * move + 1);
    for (let i = n - 1; i >= 0; i--) {
      const net = s.load[i] - s.gen[i];
      for (let m = -move; m <= move; m++) {
        const kw = m > 0 ? (m * step) / EFFICIENCY : m * step * EFFICIENCY;
        const g = net + kw;
        let c = money(g, i);
        if (m < 0) c -= kw * WEAR_CT;
        if (m > 0 && g > Math.max(capKw, 0)) c = Infinity;
        else if (g > capKw + 1e-6) c += (g - capKw) * OVER_CT;
        cost[m + move] = c;
      }
      for (let soc = 0; soc < W; soc++) {
        let best = Infinity;
        let at = soc;
        const hi = Math.min(STEPS, soc + move);
        for (let to = Math.max(0, soc - move); to <= hi; to++) {
          const v = cost[to - soc + move] + next[to];
          if (v < best - 1e-9) { best = v; at = to; }
        }
        cur[soc] = best;
        choice[i * W + soc] = at;
      }
      [cur, next] = [next, cur];
    }
  }
  const r: Run = { eur: 0, peakKw: 0, importKwh: 0, curtailedKwh: 0, overHours: 0, dischargedKwh: 0 };
  const limit = x.importKw ?? Infinity;
  let soc = 0;
  for (let i = 0; i < n; i++) {
    const m = move ? choice[i * W + soc] - soc : 0;
    const kw = m > 0 ? (m * step) / EFFICIENCY : m * step * EFFICIENCY;
    const g = s.load[i] - s.gen[i] + kw;
    r.eur += money(g, i) / 100;
    if (g > 0) r.importKwh += g;
    if (g > r.peakKw) r.peakKw = g;
    if (g > limit + 0.5) r.overHours++;
    if (g < -out) r.curtailedKwh += -out - g;
    if (m < 0) r.dischargedKwh -= kw;
    soc += m;
  }
  return r;
}

/** The lowest highest import the batteries can hold the year through (they charge whenever the import is lower). */
function lowestPeak(s: Series, x: SizingInputs, peakKw: number): number {
  const full = sizeOf(x, "battery") * USABLE;
  const power = x.batteryCount * x.batteryKw;
  const holds = (p: number) => {
    let e = full;
    for (let i = 0; i < s.load.length; i++) {
      const net = s.load[i] - s.gen[i];
      if (net > p) {
        if (net - p > power) return false;
        e -= (net - p) / EFFICIENCY;
        if (e < 0) return false;
      } else e = Math.min(full, e + Math.min(power, p - net) * EFFICIENCY);
    }
    return true;
  };
  let lo = 0;
  let hi = peakKw;
  for (let k = 0; k < 20; k++) {
    const mid = (lo + hi) / 2;
    if (holds(mid)) hi = mid;
    else lo = mid;
  }
  return hi;
}

export interface SystemYear {
  billMonth: number; // EUR, the sales taken off
  importKwh: number;
  loadKwh: number;
  genKwh: number;
  curtailedKwh: number;
  peakKw: number;
  overHours: number; // hours a year over the connection's import limit
  cyclesDay: number;
}

/** A system's year: its bill as really achieved - the batteries' part less what the forecasts' errors take. */
export function systemYear(d: YearData, x: SizingInputs): SystemYear {
  const s = seriesOf(d, x);
  const days = s.load.length / 24;
  const year = (r: Run) => (r.eur * 365) / days + r.peakKw * x.demandEurKw;
  const limit = x.importKw ?? Infinity;
  const bare = run(s, { ...x, batteryCount: 0 }, limit);
  let best = bare;
  let bill = year(bare);
  const kwh = sizeOf(x, "battery");
  if (kwh > 0 && x.batteryKw > 0) {
    // with a charge for the peak: not over what it was, then as low as it goes, or a part of the way - the lower the
    // peak, the less of the batteries is left for the price
    const caps = [x.demandEurKw > 0 ? Math.min(limit, bare.peakKw) : limit];
    if (x.demandEurKw > 0) {
      const low = lowestPeak(s, x, bare.peakKw);
      for (const part of [0.9, 0.6]) caps.push(Math.min(limit, bare.peakKw - (bare.peakKw - low) * part));
    }
    const runs = caps.map((c) => run(s, x, c));
    best = runs.reduce((a, r) => (year(r) < year(a) ? r : a));
    bill = year(bare) - (year(bare) - year(best)) * ACHIEVED;
  }
  const sum = (a: Float64Array) => a.reduce((p, v) => p + v, 0);
  return {
    billMonth: bill / 12,
    importKwh: best.importKwh,
    loadKwh: sum(s.load),
    genKwh: sum(s.gen),
    curtailedKwh: best.curtailedKwh,
    peakKw: best.peakKw,
    overHours: best.overHours,
    cyclesDay: kwh > 0 ? best.dischargedKwh / (kwh * USABLE) / days : 0,
  };
}

export interface Summary {
  before: SystemYear; // the grid alone
  after: SystemYear;
  investEur: number;
  savingMonth: number;
  costMonth: number; // the purchase spread over each element's years, with the upkeep
  paybackYears: number | null;
  ownShare: number; // of the consumption, 0..1
}

export function summaryOf(d: YearData, x: SizingInputs): Summary {
  const before = systemYear(d, { ...x, pvCount: 0, windCount: 0, batteryCount: 0 });
  const after = systemYear(d, x);
  const investEur = ELEMENTS.reduce((a, e) => a + sizeOf(x, e) * priceOf(x, e), 0);
  const savingMonth = before.billMonth - after.billMonth;
  const netYear = savingMonth * 12 - ELEMENTS.reduce((a, e) => a + sizeOf(x, e) * priceOf(x, e) * UPKEEP[e], 0);
  return {
    before,
    after,
    investEur,
    savingMonth,
    costMonth: ELEMENTS.reduce((a, e) => a + costMonthOf(x, e, sizeOf(x, e)), 0),
    paybackYears: netYear > 0 && investEur > 0 ? investEur / netYear : null,
    ownShare: after.loadKwh > 0 ? Math.max(0, 1 - after.importKwh / after.loadKwh) : 0,
  };
}

export interface SizePoint {
  size: number; // kWp, kW, kWh
  savingMonth: number; // against the same system without this element
  costMonth: number;
}

const nice = (v: number) => {
  const p = 10 ** Math.floor(Math.log10(v));
  return ([1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((k) => k * p >= v - 1e-9) ?? 10) * p;
};

/** The sizes on the curve: denser at the start, where it bends; the present size within them. */
export function sizesFor(x: SizingInputs, e: Element): number[] {
  const usual = e === "battery" ? x.dailyKwh * 0.35 : e === "pv" ? x.dailyKwh * 0.4 : x.dailyKwh * 0.2;
  const max = nice(Math.max(1, usual, sizeOf(x, e) * 1.6));
  return [0, 0.05, 0.1, 0.16, 0.24, 0.34, 0.46, 0.62, 0.8, 1].map((k) => k * max);
}

/** One size of an element, the rest as it is; `none` - the bill without the element. */
export function sizePoint(d: YearData, x: SizingInputs, e: Element, size: number, none: number): SizePoint {
  return {
    size,
    savingMonth: size > 0 ? none - systemYear(d, withSize(x, e, size)).billMonth : 0,
    costMonth: costMonthOf(x, e, size),
  };
}

/** The size with the widest gap between the saving and the cost - between the points too; 0 - it doesn't pay. */
export function bestSize(points: SizePoint[]): number {
  const net = points.map((p) => p.savingMonth - p.costMonth);
  let i = 0;
  net.forEach((v, k) => { if (v > net[i] + 1e-9) i = k; });
  if (i === 0 || i === points.length - 1) return points[i].size;
  // the top of a parabola through the three points round it
  const [a, b, c] = [points[i - 1].size, points[i].size, points[i + 1].size];
  const [fa, fb, fc] = [net[i - 1], net[i], net[i + 1]];
  const den = (b - a) * (fb - fc) - (b - c) * (fb - fa);
  return Math.abs(den) < 1e-9 ? b : b - ((b - a) ** 2 * (fb - fc) - (b - c) ** 2 * (fb - fa)) / (2 * den);
}

/** A figure between two computed sizes. */
export function between(points: SizePoint[], size: number, key: "savingMonth" | "costMonth"): number {
  const i = points.findIndex((p) => p.size >= size);
  if (i <= 0) return points[i === 0 ? 0 : points.length - 1][key];
  const [a, b] = [points[i - 1], points[i]];
  return a[key] + ((b[key] - a[key]) * (size - a.size)) / (b.size - a.size);
}

/** The price per kWp / kW / kWh under which the first of them begin to pay. */
export const breakEven = (points: SizePoint[], x: SizingInputs, e: Element) => (points[1].savingMonth * 12) / (1 / yearsOf(x, e) + UPKEEP[e]) / points[1].size;
