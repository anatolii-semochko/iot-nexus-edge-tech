/**
 * "demo-maintenance" process kind - the demo's service technician (iot AGENTS_TO_DO.md 2026-11-06, stage 2):
 * the demo runs without people, so a process does what a technician would - on a calendar (Monday and
 * Thursday 09:00 by default), every simulated aquarium: the due water tests (the values the model's water
 * has, at the test kit's resolution), the due probe calibrations, the filter cartridges, the UV lamp, the
 * CO2 cylinder, the bio-filter, the circulation flow's calibration, the fertilizer bottles and a new dosing module's calibration (the bottles'
 * levels, then the pumps) - what is due before the next visit, or already in a warning.
 *
 * It acts for a person (nexus-edge: the process's "Acts as", set by an administrator - the demo's
 * Markus Klein, the Service technician): its writes go through `apiClient.asPerson(processId)` - his
 * rights, his name on the tests, the calibrations and the commands. Reading the model's state - as the
 * process itself (the simulation is not his to see). The physical part of a job (pouring a portion, a
 * new cylinder, a cleaned filter) - the aquarium's simulation process's actions, as the Simulator page
 * does them; then the record - the same command a person gives on the aquarium's dashboard.
 *
 * Realistic, not perfect: a visit now and then a day late, an item now and then left to the next visit
 * (never one already in an error) - deterministic by the date, the same on every restart. A visit is a
 * queue of steps run a few a tick (the tick's budget), waits between them (the sensors settling, a pump
 * calibration running) - never a sleep inside a tick. Its metrics: the last visit (done / left), the
 * next one, the running visit.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- the orchestrator's types live in the nexus-edge package, not importable from a project's plugin (the aquarium's plugins - the same).
type Any = any;

export interface Config {
  timeZone?: string;
  visits?: { days?: string[]; at?: string };
  // a visit a day late / an item left to the next visit - the share of them (0..1)
  lateShare?: number;
  leaveShare?: number;
  // the bio-filter cleaned at this clogging (%) when its trend is not known yet
  filterCleanAtPercent?: number;
  // the test kits' resolution per parameter; the values the model has none of (GH, NO2, PO4, Fe) - their start
  testResolution?: Record<string, number>;
  unmodeled?: Record<string, number>;
  // the dosing module's calibration
  sensorSettleMs?: number;
  pumpCalibrationTimeoutMs?: number;
  // the circulation flow's calibration (the control's sweep)
  flowCalibrationTimeoutMs?: number;
  defaultBottleMl?: number;
  // steps a tick at most (each one a request or two)
  stepsPerTick?: number;
  // at the end of a visit the notifications are looked through: the resolved ones marked read (the active
  // stay unread) - the header's counters show what came since the last visit, not weeks of it
  readNotifications?: boolean;
}

export const DEFAULTS: Required<Config> = {
  timeZone: "Europe/Berlin",
  visits: { days: ["mon", "thu"], at: "09:00" },
  lateShare: 0.15,
  leaveShare: 0.1,
  filterCleanAtPercent: 60,
  testResolution: { KH: 0.1, GH: 0.5, pH: 0.01, NO3: 0.5, NO2: 0.01, NH4: 0.01, PO4: 0.05, Fe: 0.01 },
  unmodeled: { GH: 7, NO2: 0.02, PO4: 0.6, Fe: 0.08 },
  sensorSettleMs: 4000,
  pumpCalibrationTimeoutMs: 3 * 3600_000,
  flowCalibrationTimeoutMs: 30 * 60_000,
  defaultBottleMl: 2000,
  stepsPerTick: 3,
  readNotifications: true,
};

const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
export const PROBE_KEYS: Record<string, string> = { pH: "ph", EC: "ec", NO3: "no3", NH4: "nh4", DO: "do" };
// the notifications looked through at the end of a visit - a page of the list (the API's largest)
const NOTIFICATIONS_PAGE = 100;
// a fertilizer bottle's level sensor reads below this when the bottle is empty (the model's sensor: 300
// empty, 3700 full)
const EMPTY_RAW_BELOW = 400;

// the reference solutions a technician calibrates each probe with
export const CALIBRATION_POINTS: Record<string, number[]> = { ph: [7, 4], ec: [1413], no3: [10, 100], nh4: [1, 10], do: [100] };

/**
 * A visit's calibration record as the calibration wizard saves it (aquarium ProbeCalibrationWizard.jsx): each
 * point - the probe's reading in the reference solution and the reference, then the correction (one point -
 * an offset; two - slope and offset). The reading drifts a little from the reference (within +-3 %), the same
 * for the same `seed` (a visit's day and probe) - so the live visits and the seeded past agree.
 */
export function calibrationData(probe: string, seed: string): Record<string, unknown> {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const drift = ((h % 1000) / 1000 - 0.5) * 0.06; // -3 % .. +3 %
  const points = (CALIBRATION_POINTS[probe] ?? []).map((reference, k) => ({
    reading: Math.round(reference * (1 + drift + k * drift * 0.15) * 1000) / 1000,
    reference,
  }));
  const r3 = (v: number) => Math.round(v * 1000) / 1000;
  let fit: { slope: number; offset: number } | null = null;
  if (points.length === 1) fit = { slope: 1, offset: r3(points[0].reference - points[0].reading) };
  if (points.length >= 2) {
    const [a, b] = points;
    const slope = (b.reference - a.reference) / (b.reading - a.reading);
    fit = { slope: r3(slope), offset: r3(a.reference - slope * a.reading) };
  }
  return { points, ...(fit ?? {}), by: "service visit" };
}

// A step of a visit: a request (as the person, or reading as the process), a wait, a poll, or steps made
// when it is reached (a loop over the sensors' answers).
type Step =
  | { t: "write"; label: string; path: string; method?: string; body?: unknown }
  | { t: "wait"; ms: number }
  | { t: "until"; label: string; check: () => Promise<boolean>; pollMs: number; timeoutMs: number; startedAt?: number }
  | { t: "then"; make: () => Promise<Step[]> }
  | { t: "done"; label: string };

interface Visit {
  date: string;
  startedAt: number;
  steps: Step[];
  waitUntil: number;
  done: string[];
  left: string[];
  failed: string[];
}

interface State {
  lastVisitDate: string | null;
  lastVisit: { date: string; startedAt: number; finishedAt: number; done: string[]; left: string[]; failed: string[] } | null;
  visit: Visit | null;
  lastCheckAt: number | null;
  reported: string;
  // the API refused to act (no one set) - shown until a visit goes through
  refused: boolean;
}

// a stable share 0..1 of a key (FNV-1a) - the same answer for a date on every restart
export function share(key: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) / 0x100000000;
}

const formatters = new Map<string, Intl.DateTimeFormat>();
function localParts(t: number, timeZone: string): { date: string; weekday: string; minute: number } {
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" });
    formatters.set(timeZone, f);
  }
  const p = Object.fromEntries(f.formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, weekday: String(p.weekday).toLowerCase().slice(0, 3), minute: Number(p.hour) * 60 + Number(p.minute) };
}

export const dayAfter = (date: string, days = 1) => new Date(Date.parse(`${date}T12:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
const weekdayOf = (date: string) => WEEKDAYS[new Date(`${date}T12:00:00Z`).getUTCDay()];
const minuteOf = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
const isLate = (cfg: Required<Config>, scheduled: string) => share(`late:${scheduled}`) < cfg.lateShare;

// the visit of a day: a scheduled day on time, or the day after a late one
export function visitOn(cfg: Required<Config>, date: string): boolean {
  const days = cfg.visits.days ?? DEFAULTS.visits.days!;
  const scheduled = (d: string) => days.includes(weekdayOf(d));
  return (scheduled(date) && !isLate(cfg, date)) || (scheduled(dayAfter(date, -1)) && isLate(cfg, dayAfter(date, -1)));
}

// days to the next visit after `date` (the horizon of what is done now)
export function daysToNext(cfg: Required<Config>, date: string): number {
  for (let d = 1; d <= 14; d++) if (visitOn(cfg, dayAfter(date, d))) return d;
  return 7;
}

export const round = (v: number, step: number) => Math.round(v / step) * step;
export const fixed = (v: number, step: number) => Number(round(v, step).toFixed(Math.max(0, -Math.floor(Math.log10(step)))));

/**
 * What falls due before the next visit: each key whose interval (days; 0 - none) runs out within
 * `horizonDays` of `now` since its last time (ISO; none - due).
 */
export function dueBefore(last: Record<string, string | null | undefined>, intervals: Record<string, number>, now: number, horizonDays: number): string[] {
  return Object.entries(intervals)
    .filter(([key, interval]) => {
      if (!(interval > 0)) return false;
      const at = last[key] ? Date.parse(last[key] as string) : NaN;
      return !Number.isFinite(at) || (now - at) / 86_400_000 + horizonDays + 0.5 > interval;
    })
    .map(([key]) => key);
}

export default function registerDemoMaintenance(register: Any, { apiClient, logger, stepDue }: Any): void {
  const states = new Map<number, State>();

  const stateOf = (process: Any): State => {
    let st = states.get(process.id);
    if (!st) {
      // the last visit survives a restart in the process's own metrics
      const last = process.metrics?.lastVisit ?? null;
      st = { lastVisitDate: last?.date ?? null, lastVisit: last, visit: null, lastCheckAt: null, reported: "", refused: false };
      states.set(process.id, st);
    }
    return st;
  };

  // What one aquarium needs now - its steps (the physical part in the model, then the record).
  async function aquariumSteps(cfg: Required<Config>, visit: Visit, control: Any, sim: Any, co2: Any | null, dosing: Any | null, horizonDays: number): Promise<Step[]> {
    const steps: Step[] = [];
    const name = String(control.name).replace(/ Control$/, "");
    const m = control.metrics ?? {};
    const items: Any[] = m.maintenance ?? [];
    const due = (item: Any) => item.zone != null || (typeof item.days === "number" && item.days <= horizonDays + 0.5);
    // an item left to the next visit (never one in an error, never a setup)
    const leave = (key: string, item: Any) => item.zone !== "error" && share(`leave:${visit.date}:${control.id}:${key}`) < cfg.leaveShare;
    const take = (key: string, item: Any, label: string): boolean => {
      if (!due(item)) return false;
      if (leave(key, item)) {
        visit.left.push(`${name}: ${label}`);
        return false;
      }
      return true;
    };
    const command = (processId: number, action: string, params: Record<string, unknown> = {}) => ({ path: `/processes/${processId}/commands`, method: "POST", body: { action, params } });
    const byId = new Map(items.map((i) => [i.id, i]));

    // water tests: what runs out before the next visit (or is already due); the values - the model's water at the
    // kits' resolution, what it has no model of - the last test's value, or the start
    const services = m.services ?? {};
    const lastTests: Record<string, string> = Object.fromEntries(Object.entries(services.lastTests ?? {}).map(([k, v]: [string, Any]) => [k, v?.at]));
    const testsDue: string[] = services.testIntervals ? dueBefore(lastTests, services.testIntervals, Date.now(), horizonDays) : (services.testsDue ?? []);
    const tests = byId.get("tests") ?? { id: "tests", days: 0, zone: null };
    if (testsDue.length > 0 && take("tests", tests, "water tests")) {
      steps.push({
        t: "then",
        make: async () => {
          const water = (await apiClient.request(`/aquarium-processes/${sim.id}/state`)).state;
          const modeled: Record<string, number> = { KH: water.kh, NO3: water.no3, NH4: water.nh4, pH: 7 + Math.log10((3 * water.kh) / Math.max(0.1, water.co2)) };
          const last = m.services?.lastTests ?? {};
          return testsDue.map((parameter): Step => {
            const resolution = cfg.testResolution[parameter] ?? 0.01;
            const raw = modeled[parameter] ?? last[parameter]?.value ?? cfg.unmodeled[parameter] ?? 0;
            return {
              t: "write",
              label: `${name}: ${parameter} test`,
              path: "/aquarium-manual-tests",
              method: "POST",
              body: { aquariumNodeId: control.node_id, parameter, value: Math.max(0, fixed(raw, resolution)), note: "Service visit" },
            };
          });
        },
      });
      steps.push({ t: "done", label: `${name}: water tests (${testsDue.join(", ")})` });
    }

    // probe calibrations: the record is the calibration (the model takes the probe's drift away)
    const calibration = byId.get("calibration") ?? { id: "calibration", days: 0, zone: null };
    const calibrationDue: string[] = services.calibrationIntervals
      ? dueBefore(services.lastCalibrations ?? {}, services.calibrationIntervals, Date.now(), horizonDays)
      : (services.calibrationDue ?? []).map((label: string) => PROBE_KEYS[label]).filter(Boolean);
    if (calibrationDue.length > 0 && take("calibration", calibration, "probe calibration")) {
      for (const probe of calibrationDue) {
        const label = Object.keys(PROBE_KEYS).find((k) => PROBE_KEYS[k] === probe) ?? probe;
        steps.push({
          t: "write",
          label: `${name}: ${label} probe calibration`,
          path: "/aquarium-calibrations",
          method: "POST",
          body: { aquariumNodeId: control.node_id, probe, data: calibrationData(probe, `${new Date().toISOString().slice(0, 10)} ${probe}`) },
        });
      }
      steps.push({ t: "done", label: `${name}: probes calibrated (${calibrationDue.join(", ")})` });
    }

    // the UV lamp and the filter cartridges - replaced (a new one's life / resource as configured)
    const uv = byId.get("uvLamp");
    if (uv && take("uvLamp", uv, "UV lamp")) {
      steps.push({ t: "write", label: `${name}: UV lamp replaced`, ...command(control.id, "uvLampReplaced") });
      steps.push({ t: "done", label: `${name}: UV lamp replaced` });
    }
    for (const n of [1, 2, 3]) {
      const item = byId.get(`cartridge${n}`);
      if (item && take(`cartridge${n}`, item, `cartridge ${n}`)) {
        steps.push({ t: "write", label: `${name}: cartridge ${n} replaced`, ...command(control.id, "cartridgeReplaced", { index: n - 1 }) });
        steps.push({ t: "done", label: `${name}: ${item.title.replace(/^Water filter: /, "")} replaced` });
      }
    }

    // the CO2 cylinder: a full one in the model, then recorded
    const cylinder = byId.get("co2");
    if (cylinder && co2 && take("co2", cylinder, "CO2 cylinder")) {
      steps.push({ t: "write", label: `${name}: CO2 cylinder (model)`, ...command(sim.id, "refillCo2") });
      steps.push({ t: "write", label: `${name}: CO2 cylinder replaced`, ...command(co2.id, "cylinderReplaced") });
      steps.push({ t: "done", label: `${name}: CO2 cylinder replaced` });
    }

    // the bio-filter: cleaned in the model, then recorded; its trend not known yet - by its clogging
    const filter = byId.get("bioFilter");
    const clogged = typeof m.clogPercent === "number" && m.clogPercent >= cfg.filterCleanAtPercent;
    if (filter && (clogged || due(filter)) && take("bioFilter", { ...filter, days: clogged ? 0 : filter.days }, "bio-filter")) {
      steps.push({ t: "write", label: `${name}: bio-filter (model)`, ...command(sim.id, "cleanFilter") });
      steps.push({ t: "write", label: `${name}: bio-filter cleaned`, ...command(control.id, "filterCleaned") });
      steps.push({ t: "done", label: `${name}: bio-filter cleaned` });
    }

    // the circulation flow not calibrated (a new pump, a changed path) - the control's automatic sweep, after the
    // bio-filter's cleaning (the curve of a clean filter); never left - the flow control runs blind without it
    if ((control.messages ?? []).some((x: Any) => x.code === "flow_uncalibrated")) {
      const controlState = async () => (await apiClient.request(`/processes/${control.id}`)).metrics ?? {};
      steps.push(
        { t: "write", label: `${name}: flow calibration started`, ...command(control.id, "calibrateFlow") },
        { t: "until", label: `${name}: flow calibration started`, check: async () => Boolean((await controlState()).calibration), pollMs: 2000, timeoutMs: 60_000 },
        { t: "until", label: `${name}: flow calibration`, check: async () => !(await controlState()).calibration, pollMs: 10_000, timeoutMs: cfg.flowCalibrationTimeoutMs },
        { t: "done", label: `${name}: flow calibrated` },
      );
    }

    // a new dosing module: the bottles' levels, then the pumps, then the fertilizer (Service -> Calibration's way)
    if (byId.has("dosingSetup") && dosing) steps.push(...dosingSetupSteps(cfg, name, control, sim, dosing));
    else {
      for (const n of [1, 2, 3, 4, 5]) {
        const bottle = byId.get(`bottle${n}`);
        if (bottle && take(`bottle${n}`, bottle, `fertilizer bottle ${n}`)) {
          steps.push({ t: "write", label: `${name}: bottle ${n} refilled`, ...command(sim.id, "refillBottle", { channels: [n - 1] }) });
          steps.push({ t: "done", label: `${name}: ${bottle.title.replace(/^Fertilizer /, "fertilizer ")} refilled` });
        }
      }
    }
    return steps;
  }

  function dosingSetupSteps(cfg: Required<Config>, name: string, control: Any, sim: Any, dosing: Any): Step[] {
    const channels: Any[] = dosing.metrics?.channels ?? [];
    const selected = channels.map((c, i) => (c.enabled !== false && (!c.levelCalibrated || !c.mlPerSec) ? i : -1)).filter((i) => i >= 0);
    if (selected.length === 0) return [];
    const eq = control.config?.equipment ?? {};
    const capacity = (i: number) => Number(eq.bottlesMl?.[i]) || Number(eq.bottleMl) || cfg.defaultBottleMl;
    const portionMl = Number(dosing.config?.levelCalibration?.portionMl) || 50;
    const portions = Math.ceil(Math.max(...selected.map(capacity)) / portionMl);
    const command = (processId: number, action: string, params: Record<string, unknown> = {}) => ({ path: `/processes/${processId}/commands`, method: "POST", body: { action, params } });
    const dosingState = async () => (await apiClient.request(`/processes/${dosing.id}`)).metrics ?? {};
    const steps: Step[] = [
      // the levels: empty bottles, then a portion of water at a time
      { t: "write", label: `${name}: bottles emptied (model)`, ...command(sim.id, "emptyBottle", { channels: selected }) },
      // the level sensors show the bottles empty before the calibration starts (its point 0)
      { t: "until", label: `${name}: bottles read empty`, check: async () => {
          const ch: Any[] = (await dosingState()).channels ?? [];
          return selected.every((i) => ch[i] && ch[i].raw !== null && Number(ch[i].raw) < EMPTY_RAW_BELOW);
        }, pollMs: 2000, timeoutMs: 120_000 },
      { t: "write", label: `${name}: level calibration started`, ...command(dosing.id, "levelCalStart", { channels: selected, portionMl }) },
      { t: "until", label: `${name}: level calibration started`, check: async () => Boolean((await dosingState()).levelCal), pollMs: 2000, timeoutMs: 60_000 },
      // point 0 recorded (the empty bottles) before the first portion
      { t: "until", label: `${name}: empty point recorded`, check: async () => {
          const lc = (await dosingState()).levelCal;
          return Boolean(lc) && (lc.pending ?? []).every((n: number) => n <= 0);
        }, pollMs: 2000, timeoutMs: 120_000 },
    ];
    for (let k = 0; k < portions; k++) {
      steps.push(
        { t: "write", label: `${name}: ${portionMl} ml poured (model)`, ...command(sim.id, "addToBottle", { channels: selected, ml: portionMl, water: true }) },
        { t: "wait", ms: cfg.sensorSettleMs },
        { t: "write", label: `${name}: level point`, ...command(dosing.id, "levelCalStep") },
        // the next portion only after this point is recorded (the dosing process waits for the level to
        // rise and settle - two portions under one point would bend the table)
        { t: "until", label: `${name}: level point recorded`, check: async () => {
          const lc = (await dosingState()).levelCal;
          return Boolean(lc) && Number(lc.asked ?? 0) >= k + 1 && (lc.pending ?? []).every((n: number) => n <= 0);
        }, pollMs: 2000, timeoutMs: 180_000 },
      );
    }
    steps.push(
      { t: "write", label: `${name}: level calibration saved`, ...command(dosing.id, "levelCalFinish") },
      { t: "until", label: `${name}: level calibration saved`, check: async () => !(await dosingState()).levelCal, pollMs: 2000, timeoutMs: 60_000 },
      { t: "done", label: `${name}: fertilizer bottles' levels calibrated` },
      // the pumps: full bottles of water, pulses until each is empty (the dosing process measures)
      { t: "write", label: `${name}: bottles filled with water (model)`, ...command(sim.id, "refillBottle", { channels: selected, water: true }) },
      { t: "wait", ms: cfg.sensorSettleMs },
      { t: "write", label: `${name}: pump calibration started`, ...command(dosing.id, "pumpCalStart", { channels: selected }) },
      { t: "until", label: `${name}: pump calibration started`, check: async () => Boolean((await dosingState()).pumpCal), pollMs: 2000, timeoutMs: 60_000 },
      { t: "until", label: `${name}: pump calibration`, check: async () => !(await dosingState()).pumpCal, pollMs: 15_000, timeoutMs: cfg.pumpCalibrationTimeoutMs },
      { t: "done", label: `${name}: dosing pumps calibrated` },
      { t: "write", label: `${name}: bottles filled with fertilizer (model)`, ...command(sim.id, "refillBottle", { channels: selected }) },
      { t: "done", label: `${name}: fertilizer bottles filled` },
    );
    return steps;
  }

  // The visit's plan: every simulated aquarium (its control, simulation, CO2 and dosing processes).
  async function planVisit(cfg: Required<Config>, process: Any, date: string, now: number): Promise<Visit> {
    const visit: Visit = { date, startedAt: now, steps: [], waitUntil: 0, done: [], left: [], failed: [] };
    const [processes, nodes] = await Promise.all([apiClient.fetchProcesses(), apiClient.listNodes()]);
    const parentOf = new Map<number, number | null>(nodes.map((n: Any) => [n.id, n.parent_id ?? null]));
    const aquariumOf = (p: Any) => (p.node_id == null ? null : (parentOf.get(p.node_id) ?? p.node_id));
    const horizon = daysToNext(cfg, date);
    for (const control of processes.filter((p: Any) => p.kind === "aquarium-control")) {
      const sim = processes.find((p: Any) => p.kind === "aquarium-simulation" && p.node_id === control.node_id);
      // a real aquarium (not simulated) is a person's to service
      if (!sim || !sim.simulationTargetSimulated) continue;
      const co2 = processes.find((p: Any) => p.kind === "aquarium-co2-control" && aquariumOf(p) === control.node_id) ?? null;
      const dosing = processes.find((p: Any) => p.kind === "aquarium-nutrient-dosing" && aquariumOf(p) === control.node_id) ?? null;
      visit.steps.push(...(await aquariumSteps(cfg, visit, control, sim, co2, dosing, horizon)));
    }
    if (cfg.readNotifications) visit.steps.push({ t: "then", make: () => notificationSteps(process) });
    return visit;
  }

  // The notifications he sees (his rights - the simulations' are not his): the resolved ones marked read.
  async function notificationSteps(process: Any): Promise<Step[]> {
    const person = apiClient.asPerson(process.id);
    const resolved: number[] = [];
    for (let page = 1; ; page++) {
      const { items, total } = await person.request(`/log-messages?type=all&scope=new&page=${page}&pageSize=${NOTIFICATIONS_PAGE}`);
      for (const m of items) if (m.resolved_at) resolved.push(m.id);
      if (items.length === 0 || page * NOTIFICATIONS_PAGE >= total) break;
    }
    if (resolved.length === 0) return [];
    return [
      ...resolved.map((id): Step => ({ t: "write", label: "notification read", path: `/log-messages/${id}`, method: "PATCH", body: { hidden: true } })),
      { t: "done", label: `notifications read (${resolved.length})` },
    ];
  }

  // Runs the visit's steps: a few a tick, the waits between ticks.
  async function advance(cfg: Required<Config>, process: Any, visit: Visit, now: number): Promise<"running" | "finished" | "refused"> {
    if (now < visit.waitUntil) return "running";
    let budget = cfg.stepsPerTick;
    while (visit.steps.length > 0 && budget > 0) {
      const step = visit.steps[0];
      if (step.t === "wait") {
        visit.steps.shift();
        visit.waitUntil = now + step.ms;
        return "running";
      }
      if (step.t === "done") {
        visit.steps.shift();
        visit.done.push(step.label);
        continue;
      }
      if (step.t === "then") {
        visit.steps.shift();
        try {
          visit.steps.unshift(...(await step.make()));
        } catch (err) {
          visit.failed.push(String((err as Error).message ?? err));
        }
        budget--;
        continue;
      }
      if (step.t === "until") {
        step.startedAt ??= now;
        budget--;
        let ok = false;
        try {
          ok = await step.check();
        } catch {
          ok = false;
        }
        if (ok) {
          visit.steps.shift();
          continue;
        }
        if (now - step.startedAt > step.timeoutMs) {
          // it never came - the rest of this job is not done (to the next visit)
          visit.failed.push(`${step.label}: no answer`);
          const next = visit.steps.findIndex((s, i) => i > 0 && s.t === "done");
          visit.steps.splice(0, next >= 0 ? next + 1 : visit.steps.length);
          continue;
        }
        visit.waitUntil = now + step.pollMs;
        return "running";
      }
      visit.steps.shift();
      budget--;
      try {
        await apiClient.asPerson(process.id).request(step.path, { method: step.method ?? "POST", body: step.body === undefined ? undefined : JSON.stringify(step.body) });
      } catch (err) {
        const text = String((err as Error).message ?? err);
        // no one to act for (an administrator sets it) - the visit can't be made
        if (text.includes("acts for no one")) return "refused";
        visit.failed.push(`${step.label}: ${text.slice(0, 200)}`);
      }
    }
    return visit.steps.length > 0 ? "running" : "finished";
  }

  register("demo-maintenance", async (process: Any) => {
    const cfg: Required<Config> = { ...DEFAULTS, ...(process.config ?? {}), visits: { ...DEFAULTS.visits, ...(process.config?.visits ?? {}) } };
    const st = stateOf(process);
    const now = Date.now();
    const local = localParts(now, cfg.timeZone);

    if (!st.visit && stepDue(process.id, 60_000, st.lastCheckAt, now)) {
      st.lastCheckAt = now;
      if (visitOn(cfg, local.date) && local.minute >= minuteOf(cfg.visits.at ?? "09:00") && st.lastVisitDate !== local.date) {
        st.visit = await planVisit(cfg, process, local.date, now);
        logger.info({ processId: process.id, date: local.date, steps: st.visit.steps.length }, "maintenance visit started");
      }
    }
    if (st.visit) {
      const result = await advance(cfg, process, st.visit, now);
      if (result === "refused") {
        st.refused = true;
        st.visit = null;
      } else if (result === "finished") {
        const v = st.visit;
        st.lastVisit = { date: v.date, startedAt: v.startedAt, finishedAt: now, done: v.done, left: v.left, failed: v.failed };
        st.lastVisitDate = v.date;
        st.visit = null;
        st.refused = false;
        logger.info({ processId: process.id, date: v.date, done: v.done.length, left: v.left.length, failed: v.failed.length }, "maintenance visit finished");
      }
    }

    // the next visit (the late ones counted)
    let next: string | null = null;
    for (let d = st.lastVisitDate === local.date || local.minute >= minuteOf(cfg.visits.at ?? "09:00") ? 1 : 0; d <= 14 && !next; d++) {
      if (visitOn(cfg, dayAfter(local.date, d))) next = dayAfter(local.date, d);
    }
    const metrics = {
      lastVisit: st.lastVisit,
      nextVisit: next ? `${next} ${cfg.visits.at}` : null,
      running: st.visit ? { date: st.visit.date, stepsLeft: st.visit.steps.length, done: st.visit.done.length } : null,
    };
    const key = JSON.stringify(metrics);
    if (key !== st.reported) {
      st.reported = key;
      await apiClient.setMetrics(process.id, metrics);
    }
    await apiClient.syncMessages(
      process.id,
      "warning",
      st.refused ? [{ code: "acts_as_missing", level: 1, text: "No one to act for - set the technician in the process's settings (Acts as)" }] : [],
    );
  });
}
