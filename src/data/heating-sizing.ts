// The heating's calculator (/heating-planning/): the same year of real hours as the energy system's, with its outdoor
// temperature - the rooms' need, the heat pumps, the panels' surplus, the tanks and the rooms' own margin. Four ways to run
// the same equipment: one temperature all day, a timetable, and the plan of nexus-edge's heating-planner (model.ts) with
// its Comfort strategy (the tanks alone) and Least cost (the rooms' margin too). The heat pump's model and the store (the
// rooms' margin at the bottom, the tanks above it) are the planner's; coarser - an hour, STEPS levels, no starts or
// units - so that a browser does a year in some tens of milliseconds.
import type { SizePoint, YearData } from "./energy-sizing";

export const HEAT_PROFILES = ["office", "workshop", "home", "constant"] as const;
export type HeatProfile = (typeof HEAT_PROFILES)[number];
export const INSULATION = ["new", "renovated", "old"] as const;
export type Insulation = (typeof INSULATION)[number];
export const HEAT_ELEMENTS = ["tank", "pump", "sun"] as const;
export type HeatElement = (typeof HEAT_ELEMENTS)[number];
export const WAYS = ["thermostat", "timetable", "comfort", "cost"] as const;
export type Way = (typeof WAYS)[number];

export interface HeatInputs {
  // the rooms
  profile: HeatProfile; // when people are in
  areaM2: number;
  insulation: Insulation;
  roomC: number;
  setbackK: number; // how much cooler the empty rooms are
  marginK: number; // how far the plan may let the rooms down in the dear hours
  // the grid
  tariff: "market" | "fixed";
  extraCt: number;
  buyCt: number;
  sellCt: number;
  // the heat pumps
  pumpCount: number;
  pumpKw: number; // one, at 7 C outside
  waterC: number; // the water the rooms need
  pumpEurKw: number;
  pumpYears: number;
  // the tanks
  tankCount: number;
  tankL: number;
  tankMaxC: number;
  tankEurL: number;
  tankYears: number;
  // the panels
  sunKwp: number;
  otherKwh: number; // the site's other consumption a day - the sun covers it first
  sunEurKwp: number;
  sunYears: number;
}

const office: HeatInputs = {
  profile: "office", areaM2: 2000, insulation: "renovated", roomC: 21, setbackK: 3, marginK: 0.5,
  tariff: "market", extraCt: 17.5, buyCt: 28, sellCt: 7,
  pumpCount: 8, pumpKw: 12, waterC: 40, pumpEurKw: 1800, pumpYears: 20,
  tankCount: 2, tankL: 800, tankMaxC: 55, tankEurL: 3, tankYears: 25,
  sunKwp: 60, otherKwh: 250, sunEurKwp: 1050, sunYears: 25,
};
export const HEAT_PRESETS = {
  office,
  home: {
    ...office, profile: "home", areaM2: 160, insulation: "renovated", setbackK: 2,
    extraCt: 20, buyCt: 35, sellCt: 7.8,
    pumpCount: 1, pumpKw: 10, waterC: 40, pumpEurKw: 2800, tankCount: 1, tankL: 500, tankEurL: 4,
    sunKwp: 10, otherKwh: 10, sunEurKwp: 1400,
  },
  workshop: {
    ...office, profile: "workshop", areaM2: 1200, insulation: "old", roomC: 18, setbackK: 4, marginK: 1,
    pumpCount: 9, pumpKw: 12, waterC: 45, tankCount: 3, tankL: 800, tankMaxC: 60, sunKwp: 100, otherKwh: 300,
  },
} satisfies Record<string, HeatInputs>;
export type HeatPresetKey = keyof typeof HEAT_PRESETS;

export const HEAT_ACHIEVED = 0.8; // of what a plan with perfect knowledge saves - as with the batteries (energy-sizing.ts)
const LOSS_W_M2K: Record<Insulation, number> = { new: 0.8, renovated: 1.5, old: 2.5 }; // walls, windows and air, per m2 of floor
const CAPACITY_WH_M2K = 45; // what the rooms hold: the air, the furniture, the inner walls
const GAINS_W_M2: Record<HeatProfile, number> = { office: 5, workshop: 4, home: 3, constant: 3 };
const EMPTY_GAINS = 0.15;
const PREHEAT_K_H = 0.5; // an empty room is warmed this fast before the people come
const VENT_K = 2; // over the setpoint the windows are opened
const WATER_KWH_L_K = 0.001163;
const FLOW_OVER_K = 5; // the heat pump's flow over the tank
const TANK_LOSS_KW_K = 0.0035; // an 800 l tank's; by the surface of the others
const CELLAR_C = 18;
const MARGIN_CT = 1; // per kWh of the rooms' margin and hour - the planner's comfortCtKwhH
const STEPS = 30;
const UPKEEP: Record<HeatElement, number> = { tank: 0, pump: 0.02, sun: 0.02 };

export const heatSizeOf = (x: HeatInputs, e: HeatElement) => (e === "tank" ? x.tankCount * x.tankL : e === "pump" ? x.pumpCount * x.pumpKw : x.sunKwp);
const priceOf = (x: HeatInputs, e: HeatElement) => (e === "tank" ? x.tankEurL : e === "pump" ? x.pumpEurKw : x.sunEurKwp);
const yearsOf = (x: HeatInputs, e: HeatElement) => Math.max(1, e === "tank" ? x.tankYears : e === "pump" ? x.pumpYears : x.sunYears);
const rateOf = (x: HeatInputs, e: HeatElement) => 1 / yearsOf(x, e) + UPKEEP[e];
const withSize = (x: HeatInputs, e: HeatElement, size: number): HeatInputs =>
  e === "tank" ? { ...x, tankCount: size / 800, tankL: 800, tankMaxC: Math.max(x.tankMaxC, x.waterC) } : e === "pump" ? { ...x, pumpCount: size / 12, pumpKw: 12 } : { ...x, sunKwp: size };

/** The tanks' useful heat, kWh, and the rooms' margin. */
export const tankKwh = (x: HeatInputs) => heatSizeOf(x, "tank") * WATER_KWH_L_K * Math.max(0, x.tankMaxC - x.waterC);
export const marginKwh = (x: HeatInputs) => (x.areaM2 * CAPACITY_WH_M2K * x.marginK) / 1000;

function peopleIn(p: HeatProfile, hour: number, day: number): boolean {
  const weekend = day >= 5;
  const within = (a: number, b: number) => hour >= a && hour < b;
  switch (p) {
    case "office": return !weekend && within(7, 19);
    case "workshop": return !weekend && within(6, 18);
    case "home": return weekend ? within(7, 23) : within(6, 9) || within(16, 23);
    case "constant": return true;
  }
}

/** The heat the rooms need every hour, kW, with the empty ones `setbackK` cooler. */
function needOf(d: YearData, x: HeatInputs, setbackK: number): Float64Array {
  const n = d.temp.length;
  const ua = (x.areaM2 * LOSS_W_M2K[x.insulation]) / 1000;
  const cap = (x.areaM2 * CAPACITY_WH_M2K) / 1000;
  const people = (i: number) => peopleIn(x.profile, i % 24, Math.floor(i / 24) % 7);
  const target = new Float64Array(n);
  for (let i = n - 1; i >= 0; i--) target[i] = people(i) ? x.roomC : Math.max(x.roomC - setbackK, i < n - 1 ? target[i + 1] - PREHEAT_K_H : 0);
  const need = new Float64Array(n);
  let room = target[0];
  for (let i = 0; i < n; i++) {
    const free = (x.areaM2 * GAINS_W_M2[x.profile] * (people(i) ? 1 : EMPTY_GAINS)) / 1000 - ua * (room - d.temp[i] / 10);
    need[i] = cap > 0 ? Math.max(0, cap * (target[i] - room) - free) : 0;
    room = Math.min(x.roomC + VENT_K, room + (cap > 0 ? (need[i] + free) / cap : 0));
  }
  return need;
}

/** The planner's heat pump (heating-control/model.ts): 0.45 of the Carnot COP, 5 K at each exchanger, 1.2 .. 7. */
function copAt(outdoorC: number, tankC: number): number {
  const hot = tankC + FLOW_OVER_K + 5 + 273.15;
  const lift = Math.max(5, hot - (outdoorC - 5 + 273.15));
  return Math.max(1.2, Math.min(7, (hot / lift) * 0.45));
}
const outputShare = (outdoorC: number) => Math.max(0.5, Math.min(1.2, 1 + 0.025 * (outdoorC - 7)));

interface Money { buy: Float64Array; sell: Float64Array; spare: Float64Array; bareEur: number }
/** The prices, the sun left after the site's other consumption, and the site's bill without the heating. */
function moneyOf(d: YearData, x: HeatInputs): Money {
  const n = d.price.length;
  const m: Money = { buy: new Float64Array(n), sell: new Float64Array(n), spare: new Float64Array(n), bareEur: 0 };
  const busy = (i: number) => (peopleIn(x.profile, i % 24, Math.floor(i / 24) % 7) ? 3 : 1);
  let sum = 0;
  for (let i = 0; i < n; i++) sum += busy(i);
  for (let i = 0; i < n; i++) {
    const spot = d.price[i] / 10;
    m.buy[i] = x.tariff === "market" ? spot + x.extraCt : x.buyCt;
    m.sell[i] = x.tariff === "market" ? Math.max(0, spot) : x.sellCt;
    const net = (d.pv[i] / 1000) * x.sunKwp - (busy(i) * x.otherKwh * n) / 24 / sum;
    m.spare[i] = Math.max(0, net);
    m.bareEur -= net > 0 ? (net * m.sell[i]) / 100 : (net * m.buy[i]) / 100;
  }
  return m;
}

export interface HeatRun { eur: number; electricKwh: number; heatKwh: number; rodHours: number; sunKwh: number }

/** The year's heating: the need as it comes (`store` 0) or planned over the tanks and the rooms' margin. */
function run(d: YearData, x: HeatInputs, m: Money, need: Float64Array, tanks: number, margin: number): HeatRun {
  const n = need.length;
  const full = heatSizeOf(x, "pump");
  const size = tanks + margin;
  const planned = size > 0.05 && full > 0;
  const step = planned ? size / STEPS : 0;
  const W = planned ? STEPS + 1 : 1;
  const spanK = Math.max(0, x.tankMaxC - x.waterC);
  const tankC = (level: number) => x.waterC + (tanks > 0 ? (Math.max(0, level * step - margin) / tanks) * spanK : 0);
  const litres = heatSizeOf(x, "tank");
  const lossK = TANK_LOSS_KW_K * (litres > 0 ? (litres / 800) ** 0.67 : 0);
  // the loss over the one of a tank kept at the rooms' water
  const extraLoss = Array.from({ length: W }, (_, l) => (planned && tanks > 0 ? lossK * (tankC(l) - x.waterC) : 0));
  const euro = (kw: number, i: number) => {
    const own = Math.min(kw, m.spare[i]);
    return own * m.sell[i] + (kw - own) * m.buy[i];
  };
  /** The electricity of an hour, kW; Infinity - can't be done. */
  const cops = new Float64Array(2 * W);
  const setCops = (i: number) => {
    const o = d.temp[i] / 10;
    for (let k = 0; k < 2 * W - 1; k++) cops[k] = copAt(o, tankC(k / 2));
  };
  const electric = (i: number, l: number, to: number, cap: number) => {
    const heat = need[i] + (to - l) * step + extraLoss[l];
    if (heat < -1e-9) return Infinity;
    if (heat <= cap) return heat / cops[l + to];
    return to > l ? Infinity : cap / cops[l + to] + (heat - cap);
  };
  const choice = new Uint8Array(planned ? n * W : 0);
  if (planned) {
    let next = new Float64Array(W);
    let cur = new Float64Array(W);
    for (let i = n - 1; i >= 0; i--) {
      setCops(i);
      const cap = full * outputShare(d.temp[i] / 10);
      const reach = Math.ceil(cap / step);
      const drop = Math.ceil((need[i] + extraLoss[W - 1]) / step) + 1;
      for (let l = 0; l < W; l++) {
        let best = Infinity;
        let at = l;
        const hi = Math.min(STEPS, l + reach);
        for (let to = Math.max(0, l - drop); to <= hi; to++) {
          const kw = electric(i, l, to, cap);
          if (kw === Infinity) continue;
          const held = Math.max(0, margin - ((l + to) / 2) * step);
          const v = euro(kw, i) + held * MARGIN_CT + next[to];
          if (v < best - 1e-9) { best = v; at = to; }
        }
        cur[l] = best;
        choice[i * W + l] = at;
      }
      [cur, next] = [next, cur];
    }
  }
  const r: HeatRun = { eur: 0, electricKwh: 0, heatKwh: 0, rodHours: 0, sunKwh: 0 };
  // the tanks empty, the rooms at their setpoint
  let l = planned ? Math.round(margin / step) : 0;
  for (let i = 0; i < n; i++) {
    setCops(i);
    const cap = full * outputShare(d.temp[i] / 10);
    const to = planned ? choice[i * W + l] : 0;
    const kw = electric(i, l, to, cap);
    const heat = need[i] + (to - l) * step + extraLoss[l];
    r.eur += euro(kw, i) / 100;
    r.electricKwh += kw;
    r.heatKwh += heat;
    r.sunKwh += Math.min(kw, m.spare[i]);
    if (heat > cap + 0.01) r.rodHours++;
    l = to;
  }
  return r;
}

export interface HeatYear {
  ways: Record<Way, number>; // the heating's EUR a month, by the way it is run
  siteMonth: number; // the whole site's bill with the plan
  heatKwh: number; // a year, the plan's
  airShare: number; // of the heat - taken from the outdoor air
  sunKwh: number;
  rodHours: number; // hours a year the heat pumps are not enough and an electric rod helps
}

export function heatingYear(d: YearData, x: HeatInputs, only?: "cost"): HeatYear {
  const m = moneyOf(d, x);
  const k = 365 / (d.price.length / 24);
  const month = (eur: number) => (eur * k) / 12;
  const table = needOf(d, x, x.setbackK);
  const plain = run(d, x, m, table, 0, 0);
  const cost = run(d, x, m, table, tankKwh(x), marginKwh(x));
  const reached = (r: HeatRun) => plain.eur - Math.max(0, plain.eur - r.eur) * HEAT_ACHIEVED;
  const eur = reached(cost);
  return {
    ways: {
      thermostat: only ? 0 : month(run(d, x, m, needOf(d, x, 0), 0, 0).eur),
      timetable: month(plain.eur),
      comfort: only ? 0 : month(reached(run(d, x, m, table, tankKwh(x), 0))),
      cost: month(eur),
    },
    siteMonth: month(m.bareEur + eur),
    heatKwh: cost.heatKwh * k,
    airShare: cost.heatKwh > 0 ? Math.max(0, 1 - cost.electricKwh / cost.heatKwh) : 0,
    sunKwh: cost.sunKwh * k,
    rodHours: Math.round(cost.rodHours * k),
  };
}

const nice = (v: number) => {
  const p = 10 ** Math.floor(Math.log10(v));
  return ([1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((k) => k * p >= v - 1e-9) ?? 10) * p;
};
export function heatSizesFor(x: HeatInputs, e: HeatElement): number[] {
  // the coldest hours' need - the heat pumps' scale; the tanks and the panels after it
  const peak = (x.areaM2 * LOSS_W_M2K[x.insulation] * (x.roomC + 10)) / 1000;
  const usual = e === "tank" ? peak * 150 : e === "pump" ? peak * 1.4 : Math.max(x.otherKwh * 0.4, peak * 0.8);
  const max = nice(Math.max(1, usual, heatSizeOf(x, e) * 1.6));
  return [0, 0.05, 0.1, 0.16, 0.24, 0.34, 0.46, 0.62, 0.8, 1].map((k) => k * max);
}

/** The site's bill without the element (without heat pumps the rod heats alone). */
export const heatNone = (d: YearData, x: HeatInputs, e: HeatElement) => heatingYear(d, withSize(x, e, 0), "cost").siteMonth;
export const heatPoint = (d: YearData, x: HeatInputs, e: HeatElement, size: number, none: number): SizePoint => ({
  size,
  savingMonth: size > 0 ? none - heatingYear(d, withSize(x, e, size), "cost").siteMonth : 0,
  costMonth: (size * priceOf(x, e) * rateOf(x, e)) / 12,
});
/** The price per litre / kW / kWp under which the first of them begin to pay. */
export const heatBreakEven = (points: SizePoint[], x: HeatInputs, e: HeatElement) => (points[1].savingMonth * 12) / rateOf(x, e) / points[1].size;
