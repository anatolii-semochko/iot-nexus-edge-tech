/**
 * The demo's aquarium history (iot AGENTS_TO_DO.md 2026-11-06, stage 3): DAYS (90) before the demo started
 * recording, so the aquariums' charts (a week, a month, three months) and their tests have a past - and that
 * past agrees with what the service visits do now (plugins/demo-maintenance - the same calendar, the same
 * late visits and items left, the same rules of what falls due).
 *
 * - The time series of every aquarium-control process: each one's day as recorded (seed-demo-history-input.sql
 *   - the time-of-day profile, its spread, how much days differ) played back day by day - a slow day-to-day
 *   wander, a series of few values (a heater, the UV) switching at the same quantile all day (a day's schedule,
 *   not a flicker); a value logged on change - only its changes. The fertilizer bottles and the filter
 *   cartridges - their own sawtooth: used up at the configured daily rate, refilled / replaced on a visit when
 *   they would run out before the next one; ending near the level first recorded. The dosing pumps and their
 *   counters are not played (the dosing module was set up by the first live visit).
 * - The service visits' records: on each visit day the water tests and the probe calibrations that fall due
 *   before the next visit (Markus Klein - the process's "Acts as"), the tests' values from the played series
 *   (NO3, NH4, pH) or the simulation's water (KH), the rest a slow wander around the visits' start values.
 *
 * Raw samples are written on a 15-minute grid, then the hourly / daily aggregates refreshed over the window -
 * older than SAMPLES_RETENTION_DAYS the raw samples go, the aggregates (the long charts) stay. A marker
 * (system_settings 'demo.history': the window) makes it run once; RESEED=1 - the window's samples and
 * records made again. Deterministic per date and series.
 *
 *   make seed-demo-history        (the Energy Ledger's past too - make seed-ledger-history)
 *
 * Input: the JSON of seed-demo-history-input.sql; output: SQL on stdout. Run with tsx; the aquarium's config
 * defaults from its checkout (AQUARIUM_PATH).
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { CALIBRATION_POINTS, DEFAULTS, dueBefore, fixed, share, visitOn, daysToNext, type Config } from "../plugins/demo-maintenance/process.ts";

const AQUARIUM = path.resolve(process.env.AQUARIUM_PATH ?? "../../nexus-edge-aquarium");
const mod = (p: string) => import(pathToFileURL(path.join(AQUARIUM, p)).href);
const { withControlDefaults } = await mod("plugins/aquarium/controlConfig.ts");
const { withDosingDefaults } = await mod("plugins/aquarium/dosingConfig.ts");
const { DEFAULT_EQUIPMENT } = await mod("plugins/aquarium/model.ts");

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- the input is the query's JSON
type Any = any;
const input: Any = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const DAYS = Number(process.env.DAYS ?? 90);
const RESEED = process.env.RESEED === "1";
const STEP_MS = 15 * 60_000;
const DAY_MS = 86_400_000;
const TZ: string = input.timeZone;
const out: string[] = [];
const say = (s: string) => out.push(s);

if (!input.maintenance) {
  console.error("seed-demo-history: no service visits process (demo migration 046) - nothing seeded");
  process.exit(1);
}
if (input.marker && !RESEED) {
  console.error(`seed-demo-history: already seeded (${input.marker.from} .. ${input.marker.to}) - RESEED=1 to make it again`);
  process.exit(0);
}
// the window: up to the first recorded sample (an earlier seed's window kept)
const to = input.marker ? Date.parse(input.marker.to) : Math.floor(Date.parse(input.firstSample) / STEP_MS) * STEP_MS;
const from = input.marker ? Date.parse(input.marker.from) : to - DAYS * DAY_MS;
if (!Number.isFinite(to)) {
  console.error("seed-demo-history: no recorded aquarium samples yet - run it once the stack has run a while");
  process.exit(1);
}
const cfg: Required<Config> = { ...DEFAULTS, ...(input.maintenance.config ?? {}), visits: { ...DEFAULTS.visits, ...(input.maintenance.config?.visits ?? {}) } };
const technician: number | null = input.maintenance.actsAs ?? null;

// --- deterministic randomness per key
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

const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
function local(t: number) {
  const p = Object.fromEntries(fmt.formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, bin: Number(p.hour) * 4 + Math.floor(Number(p.minute) / 15), minute: Number(p.hour) * 60 + Number(p.minute) };
}
// the moment of a local date and minute (the zone's offset at that date's noon)
function at(date: string, minute: number): number {
  const noon = Date.parse(`${date}T12:00:00Z`);
  const l = local(noon);
  const offset = (l.minute - 12 * 60) * 60_000;
  return Date.parse(`${date}T00:00:00Z`) + minute * 60_000 - offset;
}
const iso = (t: number) => new Date(t).toISOString();

// --- the visits in the window (the service visits' calendar; the hour a little after the visits' start)
const visits: { date: string; t: number }[] = [];
for (let d = local(from).date; at(d, 0) < to; d = new Date(Date.parse(`${d}T12:00:00Z`) + DAY_MS).toISOString().slice(0, 10)) {
  if (!visitOn(cfg, d)) continue;
  const [hh, mm] = String(cfg.visits.at ?? "09:00").split(":").map(Number);
  const t = at(d, hh * 60 + mm + Math.floor(rng(`visit:${d}`)() * 90));
  if (t >= from && t < to) visits.push({ date: d, t });
}

// --- the samples: one COPY block
const rows: string[] = [];
const played = new Map<number, Map<number, number>>(); // series id -> t -> v (the tests read them)
// the counters run up from their own start (a restart, a new module) - not a day to play; the dosing - set up live
const NOT_PLAYED = /^(pump\d\.on|counter\..+|power\.dosing)$/;

function playProfile(s: Any) {
  const bins = new Map<number, Any>((s.bins ?? []).map((b: Any) => [b.bin, b]));
  if (bins.size < 48) return; // too little recorded to know its day
  // a little beyond what was recorded - never below zero for a series that never was
  const lo = s.min >= 0 ? Math.max(0, s.min - 0.1 * Math.abs(s.max - s.min)) : s.min - 0.1 * Math.abs(s.max - s.min);
  const hi = s.max + 0.1 * Math.abs(s.max - s.min);
  const few = [...bins.values()].some((b) => b.values);
  const r = rng(`series:${s.id}`);
  let wander = 0;
  let lastDate = "";
  let quantile = 0.5;
  let last: number | null = null;
  const values = new Map<number, number>();
  for (let t = from; t < to; t += STEP_MS) {
    const l = local(t);
    if (l.date !== lastDate) {
      lastDate = l.date;
      // the day: a slow wander (AR(1)) of the day's level, a day's quantile for the few-valued ones
      wander = 0.8 * wander + 0.6 * (s.daySd ?? 0) * normal(r);
      quantile = r();
    }
    const b = bins.get(l.bin) ?? bins.get((l.bin + 95) % 96) ?? bins.get((l.bin + 1) % 96);
    if (!b) continue;
    let v: number;
    if (few && b.values) {
      // the value at the day's quantile of this time of day's values
      const entries = Object.entries(b.values as Record<string, number>).map(([k, c]) => [Number(k), c] as [number, number]).sort((x, y) => x[0] - y[0]);
      const total = entries.reduce((a, [, c]) => a + c, 0);
      let acc = 0;
      v = entries[entries.length - 1][0];
      for (const [k, c] of entries) {
        acc += c / total;
        if (quantile <= acc) {
          v = k;
          break;
        }
      }
    } else {
      // a time of day that never varied (the light at night) - as it was
      v = b.sd < 1e-6 ? b.avg : clamp(b.avg + wander + 0.3 * b.sd * normal(r), lo, hi);
    }
    v = Number(v.toFixed(4));
    values.set(t, v);
    // a value logged on change - only its changes (and one a day, as the logger's max interval keeps it alive)
    if (s.mode === "change" && last !== null && Math.abs(v - last) <= 1e-6 * Math.max(1, Math.abs(v)) && l.bin !== 0) continue;
    last = v;
    rows.push(`${s.id}\t${iso(t)}\t${v}`);
  }
  played.set(s.id, values);
}

// a consumable: `percentAt(start)` - used up at `perDay` % a day, back to 100 on a visit when it would run out before the next one
function playSawtooth(s: Any, perDay: number, warnPercent: number) {
  if (!(perDay > 0)) return;
  const simulate = (start: number, write: boolean) => {
    let level = start;
    let next = 0;
    let lastT = from;
    for (let t = from; t < to; t += STEP_MS) {
      level = Math.max(0, level - (perDay * (t - lastT)) / DAY_MS);
      lastT = t;
      while (next < visits.length && visits[next].t <= t) {
        const v = visits[next++];
        const daysLeft = (level - warnPercent) / perDay;
        if (daysLeft <= daysToNext(cfg, v.date) + 0.5 && !(share(`leave:${v.date}:${s.processId}:${s.key}`) < cfg.leaveShare && level > warnPercent)) level = 100;
      }
      if (write && local(t).bin % 4 === 0) rows.push(`${s.id}\t${iso(t)}\t${level.toFixed(2)}`);
    }
    return level;
  };
  // the start that ends nearest the level first recorded
  const target = typeof s.first === "number" ? s.first : 80;
  let best = 100;
  let bestErr = Infinity;
  for (let start = 5; start <= 100; start += 1) {
    const err = Math.abs(simulate(start, false) - target);
    if (err < bestErr) [best, bestErr] = [start, err];
  }
  simulate(best, true);
}

const controls = new Map<number, Any>(input.controls.map((c: Any) => [c.id, c]));
const dosingOf = (nodeId: number) => (input.dosing as Any[]).find((d) => d.nodeId === nodeId) ?? null;
const simOf = (nodeId: number) => (input.sims as Any[]).find((x) => x.nodeId === nodeId) ?? null;

for (const s of input.series as Any[]) {
  const control = controls.get(s.processId);
  if (!control || NOT_PLAYED.test(s.key)) continue;
  const ctl = withControlDefaults(control.config ?? {});
  const eq = { ...DEFAULT_EQUIPMENT, ...(control.config?.equipment ?? {}) };
  const bottle = /^bottle(\d)\.level$/.exec(s.key);
  const cartridge = /^cartridge(\d)\.level$/.exec(s.key);
  if (bottle) {
    const i = Number(bottle[1]) - 1;
    const dosing = dosingOf(control.nodeId);
    const channel = dosing ? withDosingDefaults(dosing.config ?? {}).channels[i] : null;
    const capacityMl = Number(eq.bottlesMl?.[i]) || Number(eq.bottleMl);
    if (channel && channel.enabled !== false && capacityMl > 0) playSawtooth(s, (100 * channel.dailyMl) / capacityMl, 10);
  } else if (cartridge) {
    const c = ctl.cartridge.list[Number(cartridge[1]) - 1];
    const dailyL = (eq.volumeL * ctl.waterChange.dailyPercent) / 100;
    if (c?.capacityL > 0) playSawtooth(s, (100 * dailyL) / c.capacityL, c.warnPercent ?? ctl.cartridge.warnPercent);
  } else {
    playProfile(s);
  }
}

// --- the records: the visits' water tests and probe calibrations
const tests: string[] = [];
const calibrations: string[] = [];
const PROBE_SERIES: Record<string, string> = { ph: "ph.main", ec: "ec.main", no3: "no3.main", nh4: "nh4.main", do: "o2.main" };
const TEST_SERIES: Record<string, string> = { pH: "ph.main", NO3: "no3.main", NH4: "nh4.main" };
const sqlText = (v: string) => `'${v.replace(/'/g, "''")}'`;

for (const control of input.controls as Any[]) {
  const ctl = withControlDefaults(control.config ?? {});
  const seriesOf = new Map<string, Any>((input.series as Any[]).filter((s) => s.processId === control.id).map((s) => [s.key, s]));
  const water = simOf(control.nodeId)?.state ?? {};
  const r = rng(`records:${control.id}`);
  const probes = Object.keys(PROBE_SERIES).filter((p) => seriesOf.has(PROBE_SERIES[p]));
  const calibrationIntervals = Object.fromEntries(probes.map((p) => [p, ctl.calibration.intervalDays[p] ?? 0]));
  // each record's last time before the window - spread over its interval
  const lastTest: Record<string, string> = {};
  for (const [p, d] of Object.entries(ctl.manualTests.intervalDays as Record<string, number>)) if (d > 0) lastTest[p] = iso(from - r() * d * DAY_MS);
  const lastCal: Record<string, string> = {};
  for (const [p, d] of Object.entries(calibrationIntervals)) if (d > 0) lastCal[p] = iso(from - r() * d * DAY_MS);
  // what the model has no water of - a slow wander around the visits' start values
  const walk: Record<string, number> = { ...cfg.unmodeled, KH: water.kh ?? 6, NO3: water.no3 ?? 10, NH4: water.nh4 ?? 0.02 };
  const playedAt = (key: string, t: number): number | null => {
    const s = seriesOf.get(key);
    const values = s ? played.get(s.id) : undefined;
    return values?.get(Math.floor(t / STEP_MS) * STEP_MS) ?? null;
  };
  for (const v of visits) {
    const horizon = daysToNext(cfg, v.date);
    // KH holds (the water's buffer); the others without a played series of this aquarium wander slowly
    for (const p of Object.keys(walk)) if (p !== "KH" && !(TEST_SERIES[p] && seriesOf.has(TEST_SERIES[p]))) walk[p] = Math.max(0, walk[p] * (1 + 0.04 * normal(r)));
    const testsDue = dueBefore(lastTest, ctl.manualTests.intervalDays, v.t, horizon);
    if (testsDue.length > 0 && !(share(`leave:${v.date}:${control.id}:tests`) < cfg.leaveShare)) {
      testsDue.forEach((p, k) => {
        const t = v.t + k * 40_000;
        const fromSeries = TEST_SERIES[p] ? playedAt(TEST_SERIES[p], t) : null;
        const raw = fromSeries ?? (p === "pH" ? 7 + Math.log10((3 * (water.kh ?? 6)) / Math.max(0.1, water.co2 ?? 10)) : walk[p] ?? 0);
        const value = Math.max(0, fixed(raw, cfg.testResolution[p] ?? 0.01));
        tests.push(`(${control.nodeId}, ${sqlText(p)}, ${value}, ${sqlText(iso(t))}, 'Service visit', ${technician ?? "NULL"})`);
        lastTest[p] = iso(t);
      });
    }
    const calibrationDue = dueBefore(lastCal, calibrationIntervals, v.t, horizon);
    if (calibrationDue.length > 0 && !(share(`leave:${v.date}:${control.id}:calibration`) < cfg.leaveShare)) {
      calibrationDue.forEach((p, k) => {
        const t = v.t + 15 * 60_000 + k * 90_000;
        const data = JSON.stringify({ points: CALIBRATION_POINTS[p] ?? [], by: "service visit" });
        calibrations.push(`(${control.nodeId}, ${sqlText(p)}, ${sqlText(iso(t))}, ${sqlText(data)}::jsonb, ${technician ?? "NULL"})`);
        lastCal[p] = iso(t);
      });
    }
  }
}

// --- the SQL
const seriesIds = (input.series as Any[]).filter((s) => controls.has(s.processId)).map((s) => s.id);
const nodeIds = (input.controls as Any[]).map((c) => c.nodeId);
say("\\set ON_ERROR_STOP on");
say("BEGIN;");
if (seriesIds.length) say(`DELETE FROM samples WHERE series_id IN (${seriesIds.join(",")}) AND t >= ${sqlText(iso(from))} AND t < ${sqlText(iso(to))};`);
if (nodeIds.length) {
  say(`DELETE FROM aquarium_manual_tests WHERE aquarium_node_id IN (${nodeIds.join(",")}) AND tested_at >= ${sqlText(iso(from))} AND tested_at < ${sqlText(iso(to))} AND note = 'Service visit';`);
  say(`DELETE FROM aquarium_calibrations WHERE aquarium_node_id IN (${nodeIds.join(",")}) AND calibrated_at >= ${sqlText(iso(from))} AND calibrated_at < ${sqlText(iso(to))} AND data->>'by' = 'service visit';`);
}
say("COPY samples (series_id, t, v) FROM stdin;");
for (const row of rows) say(row);
say("\\.");
if (tests.length) say(`INSERT INTO aquarium_manual_tests (aquarium_node_id, parameter, value, tested_at, note, author_user_id) VALUES\n${tests.join(",\n")};`);
if (calibrations.length) say(`INSERT INTO aquarium_calibrations (aquarium_node_id, probe, calibrated_at, data, author_user_id) VALUES\n${calibrations.join(",\n")};`);
say(
  `INSERT INTO system_settings (key, value) VALUES ('demo.history', ${sqlText(JSON.stringify({ from: iso(from), to: iso(to), days: Math.round((to - from) / DAY_MS) }))}::jsonb)
   ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();`,
);
say("COMMIT;");
// the aggregates over the window (outside a transaction - TimescaleDB's rule)
say(`CALL refresh_continuous_aggregate('samples_hourly', ${sqlText(iso(from))}::timestamptz, ${sqlText(iso(to))}::timestamptz);`);
say(`CALL refresh_continuous_aggregate('samples_daily', ${sqlText(iso(from - DAY_MS))}::timestamptz, ${sqlText(iso(to + DAY_MS))}::timestamptz);`);
process.stdout.write(out.join("\n") + "\n");
console.error(`seed-demo-history: ${iso(from).slice(0, 10)} .. ${iso(to).slice(0, 10)} - ${rows.length} samples, ${visits.length} visits, ${tests.length} tests, ${calibrations.length} calibrations`);
