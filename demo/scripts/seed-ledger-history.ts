/**
 * The demo's Energy Ledger history (iot AGENTS_TO_DO.md 2026-10-25, stage E): the days before the demo
 * started recording, simulated with the platform's own models so the Journal, the reviews and the similar
 * days have a past to work on - each day's weather (Kassel's season: the sun's height and the day's length,
 * the clouds, the temperature, the wind - each day following the one before), the day-ahead prices and the
 * consumption (their shape by weekday and hour taken from the demo's own recorded samples), the public
 * holidays (Hesse) as days off, the PV and the wind by the energy field's models (its units, the soiled
 * PV block), the forecast's errors, the batteries planned by the ledger's optimiser on the forecast and
 * run on the real day, then the day's record, its 15-minute samples and its review - as the ledger itself
 * writes them. Days already recorded are never touched; deterministic per date.
 *
 *   make seed-ledger-history            (DAYS=90 by default; RESEED=1 - the seeded days made again)
 *
 * Input: a JSON file (the Makefile's query - the processes' configs, the recorded days, the samples);
 * output: SQL on stdout. Run with tsx from the Rasbora checkout (its packages' pure modules).
 */
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { Sample } from "../../../rasbora/devices/processes/energy-ledger/learning.ts";
import type { PlanLimits, PlanSlot } from "../../../rasbora/devices/processes/energy-ledger/plan.ts";
import type { StrategyKey } from "../../../rasbora/devices/processes/energy-ledger/strategies.ts";

// the Rasbora checkout (the demo's .env RASBORA_SOURCE_PATH - the Makefile passes it)
const SOURCE = path.resolve(process.env.RASBORA_SOURCE_PATH ?? process.env.NEXUS_EDGE_SOURCE_PATH ?? "../../rasbora");
const mod = (p: string) => import(pathToFileURL(path.join(SOURCE, p)).href);
const { loadAt, pvPower, turbinePower, windAtHub } = await mod("devices/processes/energy-field/model.ts");
const { accuracyOf } = await mod("devices/processes/energy-ledger/learning.ts");
const { optimise } = await mod("devices/processes/energy-ledger/plan.ts");
const { dayPrices, reviewDay } = await mod("devices/processes/energy-ledger/review.ts");
const { shape, STRATEGY_DEFAULTS } = await mod("devices/processes/energy-ledger/strategies.ts");
const { arraySocMaxPct } = await mod("devices/lib/batteryLimits.ts");
// date-holidays: the api's (a checkout with its packages installed), else beside this script (the server's
// seed container - deploy/scripts/seed-history.sh installs it there)
const Holidays = (() => {
  try {
    return createRequire(path.join(SOURCE, "apps/api/package.json"))("date-holidays");
  } catch {
    return createRequire(import.meta.url)("date-holidays");
  }
})();

const input = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const DAYS = Number(process.env.DAYS ?? 90);
const TZ = input.ledger.config.timeZone || "Europe/Berlin";
const field = input.field.config;
const limitsCfg = input.grid?.config?.limits ?? {};
const ledgerId: number = input.ledger.id;
const reseed = process.env.RESEED === "1";
const recorded = new Set<string>([...(input.days ?? []), ...(reseed ? [] : (input.seededDays ?? []))]);
// the cost accounts of a seeded day: a recorded day's of its kind (working / not) scaled by the consumption
// (the electricity), the delivered heat (the heat) and the price level (the money)
const accountDays: { day: string; accounts: any; loadKwh: number; deliveredHeatKwh: number; allBoughtEur: number }[] = input.accountDays ?? [];
const templateOf = (working: boolean) =>
  accountDays.find((d) => {
    const w = new Date(`${d.day}T12:00:00Z`).getUTCDay();
    return (w >= 1 && w <= 5) === working;
  }) ?? accountDays[0];
const samples: Sample[] = input.samples ?? [];

// --- the site's season (Kassel, 51.3 N): the clear sky's noon radiation W/m², the day's length h, the mean temperature C
const NOON_WM2 = [250, 380, 550, 700, 800, 850, 830, 750, 600, 420, 280, 200];
const DAY_H = [8.3, 9.9, 11.8, 13.8, 15.6, 16.5, 16.0, 14.5, 12.5, 10.5, 8.8, 7.9];
const MEAN_C = [1, 2, 5, 9, 13, 16, 18, 18, 14, 10, 5, 2];
const HOLIDAYS = new Holidays(input.ledger.config.calendar?.country ?? "DE", input.ledger.config.calendar?.region ?? "HE");

/** A small deterministic random source per date. */
function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
const normal = (r: () => number) => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r());
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));
const r2 = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;

const localParts = (ms: number) => {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" }).formatToParts(new Date(ms));
  const g = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  return { month: Number(g("month")), hour: Number(g("hour")), minute: Number(g("hour")) * 60 + Number(g("minute")), weekday: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday")) };
};
const localDate = (ms: number) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));
/** The local midnight of a date, ms (the zone's offset at its noon). */
function midnight(day: string): number {
  const noon = Date.parse(`${day}T12:00:00Z`);
  return Date.parse(`${day}T00:00:00Z`) - (localParts(noon).hour - 12) * 3_600_000;
}

// --- the demo's own shapes from its recorded samples: the prices and the consumption by weekend / hour
const shapeOf = (pick: (s: Sample) => number) => {
  const cell = new Map<string, { sum: number; n: number }>();
  for (const s of samples) {
    const k = `${s.weekday === 0 || s.weekday === 6 ? "we" : "wd"}-${s.hour}`;
    const c = cell.get(k) ?? { sum: 0, n: 0 };
    c.sum += pick(s);
    c.n++;
    cell.set(k, c);
  }
  return (weekend: boolean, hour: number) => {
    const c = cell.get(`${weekend ? "we" : "wd"}-${hour}`) ?? cell.get(`wd-${hour}`);
    return c ? c.sum / c.n : null;
  };
};
const buyShape = shapeOf((s) => s.buy);
const sellShape = shapeOf((s) => s.sell);
// the consumption's scale: the recorded samples' actual over the profile alone (the heating, the estate's meters on top)
const profile = field.consumer?.profile;
const loadScale = (() => {
  let a = 0;
  let m = 0;
  for (const s of samples) {
    a += s.loadA;
    m += loadAt(profile, s.hour * 60 + 7, s.weekday);
  }
  return m > 0 ? clamp(a / m, 0.8, 3) : 1;
})();

const disabled = new Set<number>(field.disabled ?? []);
const pvBlocks = (field.pvBlocks ?? []).filter((b: any) => !disabled.has(b.nodeId));
const turbines = (field.turbines ?? []).filter((t: any) => !disabled.has(t.nodeId));
const units = (field.batteries ?? []).filter((b: any) => !disabled.has(b.nodeId));
const losses: Record<string, number> = field.simulation?.pvLosses ?? {};
const battery = {
  capacityKwh: units.reduce((a: number, b: any) => a + b.capacityKwh, 0),
  maxChargeKw: units.reduce((a: number, b: any) => a + b.maxChargeKw, 0),
  maxDischargeKw: units.reduce((a: number, b: any) => a + b.maxDischargeKw, 0),
  efficiency: input.ledger.config.plan?.efficiency ?? 0.97,
};
const fs0 = { socMinPct: 10, socMaxPct: 95, reservePct: 20, exportAllowed: true, gridChargeAllowed: true, ...(field.strategy ?? {}) };
const limits: PlanLimits = {
  socMinPct: Math.max(fs0.socMinPct, fs0.reservePct),
  socMaxPct: arraySocMaxPct(units, fs0.socMaxPct),
  exportAllowed: fs0.exportAllowed,
  gridChargeAllowed: fs0.gridChargeAllowed,
  maxImportKw: limitsCfg.maxImportKw ?? null,
  maxExportKw: limitsCfg.maxExportKw ?? null,
  wearCtKwh: input.ledger.config.plan?.wearCtKwh ?? 3,
};
const params = { ...STRATEGY_DEFAULTS, ...(input.ledger.config.strategy ?? {}) };
const HEAT_KW_PER_K = 2.5; // the heatings' electricity per kelvin under 18 C (the demo's recorded days)
const COP = 3.4;

const today = localDate(Date.now());
const plusDays = (day: string, n: number) => new Date(Date.parse(`${day}T12:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
const sql: string[] = ["BEGIN;"];
if (reseed && (input.seededDays ?? []).length) {
  const days = (input.seededDays as string[]).map((d) => `'${d}'`).join(", ");
  sql.push(`DELETE FROM ledger_samples WHERE process_id = ${ledgerId} AND (to_char(t AT TIME ZONE '${TZ}', 'YYYY-MM-DD')) IN (${days});`);
  sql.push(`DELETE FROM ledger_days WHERE process_id = ${ledgerId} AND data ? 'seeded';`);
}
let seeded = 0;
let soc = 50;
// the weather's day-to-day memory (the clouds, the wind's and the temperature's anomalies)
let clouds = 0.5;
let windAnom = 0;
let tempAnom = 0;

for (let n = DAYS; n >= 1; n--) {
  const day = plusDays(today, -n);
  const r = rng(`ledger-history:${day}`);
  clouds = clamp(0.55 * clouds + 0.45 * r() + 0.1 * normal(r), 0, 0.95);
  windAnom = clamp(0.6 * windAnom + 1.2 * normal(r), -3, 4);
  tempAnom = clamp(0.7 * tempAnom + 1.5 * normal(r), -7, 7);
  if (recorded.has(day)) continue;

  const start = midnight(day);
  const month = Number(day.slice(5, 7));
  const weekday = new Date(`${day}T12:00:00Z`).getUTCDay();
  const holiday = (HOLIDAYS.isHoliday(new Date(`${day}T12:00:00`)) || []).find((h: any) => h.type === "public");
  const working = !holiday && weekday >= 1 && weekday <= 5;
  const profileWeekday = working ? (weekday >= 1 && weekday <= 5 ? weekday : 3) : weekday === 0 || weekday === 6 ? weekday : 0;
  const weekend = !working;
  const priceLevel = 1 + 0.12 * normal(r);
  const priceSpread = clamp(1 + 0.25 * normal(r), 0.5, 1.8);
  const errPv = clamp(1 + 0.14 * normal(r), 0.6, 1.5);
  const errWind = clamp(1 + 0.22 * normal(r), 0.5, 1.7);
  const errLoad = clamp(1 + 0.05 * normal(r), 0.85, 1.15);
  // the strategy the demo "ran" - mostly the least cost, now and then another (the similar days' variety)
  const pick = r();
  const ran: StrategyKey = pick < 0.75 ? "cost" : pick < 0.85 ? "selfSufficiency" : pick < 0.93 ? "sales" : "reserve";

  const actual: PlanSlot[] = [];
  const forecast: PlanSlot[] = [];
  const meta: { pv: number; wind: number; pvF: number; windF: number; loadF: number; hour: number; temp: number; windMs: number; rad: number }[] = [];
  const sunrise = 12.6 - DAY_H[month - 1] / 2;
  for (let i = 0; i < 96; i++) {
    const t = start + i * 900_000;
    const p = localParts(t + 450_000);
    const h = p.hour + (p.minute % 60) / 60 + 0.125;
    const sun = h > sunrise && h < sunrise + DAY_H[month - 1] ? Math.sin((Math.PI * (h - sunrise)) / DAY_H[month - 1]) : 0;
    const rad = Math.max(0, NOON_WM2[month - 1] * sun * (1 - 0.8 * clamp(clouds + 0.15 * normal(r), 0, 1)));
    const temp = MEAN_C[month - 1] + tempAnom + 4 * Math.sin((Math.PI * (h - 9)) / 12);
    const windMs = Math.max(0, 3.4 + windAnom + 0.8 * Math.sin((Math.PI * (h - 6)) / 12) + 0.6 * normal(r));
    const pv = pvBlocks.reduce((a: number, b: any) => a + pvPower(b, rad, temp) * (losses[String(b.nodeId)] ?? 1), 0);
    const wind = turbines.reduce((a: number, tb: any) => a + turbinePower(tb, windAtHub(windMs, tb.hubHeightM)).kw, 0);
    const heat = HEAT_KW_PER_K * Math.max(0, 18 - temp);
    const load = Math.max(0, loadAt(profile, p.minute, profileWeekday) * loadScale + heat * 0.35) * (1 + 0.03 * normal(r));
    const base = buyShape(weekend, p.hour) ?? (weekend ? 21 : 31);
    const mean = weekend ? 21 : 31;
    const buy = r2(Math.max(5, (mean + (base - mean) * priceSpread) * priceLevel - (rad > 300 ? 0.004 * (rad - 300) : 0)), 2);
    const sell = r2(Math.max(0, (sellShape(weekend, p.hour) ?? 8) * priceLevel), 2);
    actual.push({ t, end: t + 900_000, hours: 0.25, buyCtKwh: buy, sellCtKwh: sell, generationKw: pv + wind, pvKw: pv, windKw: wind, loadKw: load });
    const pvF = pv * errPv;
    const windF = wind * errWind;
    const loadF = load * errLoad;
    forecast.push({ t, end: t + 900_000, hours: 0.25, buyCtKwh: buy, sellCtKwh: sell, generationKw: pvF + windF, pvKw: pvF, windKw: windF, loadKw: loadF });
    meta.push({ pv, wind, pvF, windF, loadF, hour: p.hour, temp, windMs, rad });
  }

  // the plan on the forecast, run on the real day (the SoC kept within the array's band)
  const shaped = shape(ran, forecast, limits, params);
  const planned = optimise(shaped.slots, { ...battery, socPct: soc }, shaped.limits);
  const day0: Record<string, number> = { loadKwh: 0, heatElecKwh: 0, pvKwh: 0, windKwh: 0, importKwh: 0, exportKwh: 0, chargeKwh: 0, dischargeKwh: 0, curtailedKwh: 0, allBoughtEur: 0, costEur: 0, revenueEur: 0, heatCostEur: 0, peakImportKw: 0, sunKwhM2: 0 };
  const daySamples: Sample[] = [];
  let windSum = 0;
  let windMax = 0;
  let tMin = Infinity;
  let tMax = -Infinity;
  actual.forEach((s, i) => {
    const m = meta[i];
    let kw = planned[i].batteryKw;
    const perPct = battery.capacityKwh / 100;
    if (kw > 0) kw = Math.min(kw, Math.max(0, ((soc - fs0.socMinPct) * perPct * battery.efficiency) / s.hours));
    else kw = -Math.min(-kw, Math.max(0, ((limits.socMaxPct - soc) * perPct) / battery.efficiency / s.hours));
    const socStart = soc;
    soc = clamp(soc - (kw > 0 ? (kw * s.hours) / battery.efficiency : kw * s.hours * battery.efficiency) / perPct, 0, 100);
    const net = s.loadKw - s.generationKw - kw;
    const imp = Math.max(0, net);
    const exp = net < 0 ? Math.min(-net, limits.maxExportKw ?? Infinity) : 0;
    const heatKw = HEAT_KW_PER_K * Math.max(0, 18 - m.temp) * 0.35;
    day0.loadKwh += s.loadKw * s.hours;
    day0.heatElecKwh += heatKw * s.hours;
    day0.pvKwh += m.pv * s.hours;
    day0.windKwh += m.wind * s.hours;
    day0.importKwh += imp * s.hours;
    day0.exportKwh += exp * s.hours;
    day0.chargeKwh += Math.max(0, -kw) * s.hours;
    day0.dischargeKwh += Math.max(0, kw) * s.hours;
    day0.curtailedKwh += net < 0 ? (-net - exp) * s.hours : 0;
    day0.allBoughtEur += (s.loadKw * s.hours * s.buyCtKwh) / 100;
    day0.costEur += (imp * s.hours * s.buyCtKwh) / 100;
    day0.revenueEur += (exp * s.hours * s.sellCtKwh) / 100;
    day0.heatCostEur += (heatKw * s.hours * s.buyCtKwh) / 100;
    day0.peakImportKw = Math.max(day0.peakImportKw, imp);
    day0.sunKwhM2 += (m.rad * s.hours) / 1000;
    windSum += m.windMs;
    windMax = Math.max(windMax, m.windMs);
    tMin = Math.min(tMin, m.temp);
    tMax = Math.max(tMax, m.temp);
    daySamples.push({
      t: s.t,
      hours: 0.25,
      pvF: r2(m.pvF),
      pvA: r2(m.pv),
      windF: r2(m.windF),
      windA: r2(m.wind),
      loadF: r2(m.loadF),
      loadA: r2(s.loadKw),
      batA: r2(kw),
      buy: s.buyCtKwh,
      sell: s.sellCtKwh,
      socStart: r2(socStart, 1),
      weekday,
      hour: m.hour,
      month,
    });
  });
  const avgBuy = day0.allBoughtEur / Math.max(1e-9, day0.loadKwh) * 100;
  const delivered = day0.heatElecKwh * COP;
  const record: Record<string, unknown> = {
    ...Object.fromEntries(Object.entries(day0).map(([k, v]) => [k, r2(v, 3)])),
    deliveredHeatKwh: r2(delivered, 3),
    noStorageKwh: r2(day0.heatElecKwh * 1.08, 3),
    heatDirectEur: r2((delivered * avgBuy) / 100, 3),
    heatNoStorageEur: r2((day0.heatElecKwh * 1.08 * (avgBuy * 1.05)) / 100, 3),
    windAvgMs: r2(windSum / 96, 3),
    windMaxMs: r2(windMax, 1),
    tempMinC: r2(tMin, 1),
    tempMaxC: r2(tMax, 1),
    minutes: 1440,
    accuracy: accuracyOf(daySamples),
    strategy: ran,
    dayType: { weekday, working, reason: holiday ? holiday.name : null },
    notes: holiday ? [{ day, kind: "holiday", text: holiday.name, startsAt: null, endsAt: null, nodeIds: [], source: "auto" }] : [],
    prices: dayPrices(daySamples),
    seeded: true, // simulated history (the demo's past before it recorded) - not a recorded day
  };
  const tpl = templateOf(working);
  if (tpl?.accounts?.items) {
    const kE = tpl.loadKwh > 0 ? day0.loadKwh / tpl.loadKwh : 1;
    const kH = tpl.deliveredHeatKwh > 0 ? delivered / tpl.deliveredHeatKwh : 1;
    const kP = tpl.allBoughtEur > 0 && tpl.loadKwh > 0 ? day0.allBoughtEur / day0.loadKwh / (tpl.allBoughtEur / tpl.loadKwh) : 1;
    const items = tpl.accounts.items.map((a: any) => {
      const x = { ...a, elecKwh: r2(a.elecKwh * kE), elecEur: r2(a.elecEur * kE * kP), heatKwh: r2(a.heatKwh * kH), heatEur: r2(a.heatEur * kH * kP) };
      return { ...x, totalEur: r2(x.elecEur + x.heatEur) };
    });
    const byKind = Object.fromEntries(["private", "business", "tenant"].map((k) => [k, r2(items.filter((a: any) => a.kind === k).reduce((s: number, a: any) => s + a.totalEur, 0))]));
    const otherEur = r2(Math.max(0, day0.allBoughtEur - Object.values(byKind).reduce((s: number, v) => s + (v as number), 0)));
    record.accounts = { items, byKind, otherEur };
  }
  const review = reviewDay({
    samples: daySamples,
    battery,
    limits,
    params,
    ran,
    socEndPct: soc,
    reserveFloorPct: fs0.socMinPct,
    reservePct: Math.max(fs0.socMinPct, fs0.reservePct),
    minGainEur: input.ledger.config.strategy?.minGainEur ?? 1,
  });
  if (review) {
    record.review = review;
    record.hindsight = { best: review.best, eur: review.eur };
  }
  seeded++;
  const q = (x: unknown) => `'${JSON.stringify(x).replace(/'/g, "''")}'`;
  sql.push(`INSERT INTO ledger_days (process_id, day, data, partial, final) VALUES (${ledgerId}, '${day}', ${q(record)}::jsonb, false, true) ON CONFLICT (process_id, day) DO NOTHING;`);
  const values = daySamples.map((s) => `(${ledgerId}, to_timestamp(${s.t} / 1000.0), ${q(s)}::jsonb)`);
  sql.push(`INSERT INTO ledger_samples (process_id, t, data) VALUES\n${values.join(",\n")}\nON CONFLICT (process_id, t) DO NOTHING;`);
}
sql.push("COMMIT;");
process.stdout.write(sql.join("\n") + "\n");
process.stderr.write(`seed-ledger-history: ${seeded} days (load scale ${loadScale.toFixed(2)})\n`);
