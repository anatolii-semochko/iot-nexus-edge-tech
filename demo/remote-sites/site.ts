/* eslint-disable @typescript-eslint/no-explicit-any -- the processes' configs and metrics are loose JSON */
// A remote site's aquarium: a small model over the state a real one reports (README.md).
import { snapshotFrom, sampleValues } from "../aquarium/gauges.ts";
import { aquariumLink } from "../aquarium/link.ts";
import { liveElements } from "../aquarium/liveModel.ts";
import { maintenanceItems } from "../aquarium/maintenance.ts";
import { withControlDefaults } from "../aquarium/controlConfig.ts";

const DAY_MS = 86_400_000;
const HEATING_C_PER_H = 1.2;
const COOLING_PER_H = 0.03; // of the difference to the room
const WARM_STEP_MS = 3_600_000;

export interface SiteFile {
  key: string;
  process: string;
  reportSeconds: number;
  // the channel is up for `upMinutes` of every `everyMinutes`; absent - always
  channel?: { everyMinutes: number; upMinutes: number };
  roomTemp: number;
  // a value that drifts, a day (its curve of the last days - for the forecast)
  drift: Record<string, number>;
  issues: { type: "warning" | "error"; code: string; text: string; i18n: object | null }[];
  nodes: any[];
  processes: any[];
}

const minuteOf = (now: number) => new Date(now).getHours() * 60 + new Date(now).getMinutes();
const toMinute = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const inWindow = (w: { on: string; off: string }, minute: number) => {
  const [on, off] = [toMinute(w.on), toMinute(w.off)];
  return on <= off ? minute >= on && minute < off : minute >= on || minute < off;
};

export class Site {
  private last = Date.now();
  readonly file: SiteFile;
  constructor(file: SiteFile) {
    this.file = file;
  }

  private process(kind: string): any {
    return this.file.processes.find((p) => p.kind === kind);
  }

  /** The time passed since the last look. */
  step(now: number): void {
    const hours = (now - this.last) / 3_600_000;
    this.last = now;
    const control = this.process("aquarium-control");
    const m = control.metrics;
    const cfg = withControlDefaults(control.config) as any;
    const minute = minuteOf(now);
    const wave = Math.sin((now / DAY_MS) * 2 * Math.PI);

    // the water: the heater between its two points, the room pulls it down
    m.roomTemp = Math.round((this.file.roomTemp + wave) * 10) / 10;
    let left = hours;
    while (left > 0) {
      const dt = Math.min(left, 1 / 60);
      if (m.waterTemp <= cfg.heater.onBelow) m.heaterOn = true;
      if (m.waterTemp >= cfg.heater.offAbove) m.heaterOn = false;
      m.waterTemp += (m.heaterOn ? HEATING_C_PER_H * dt : 0) - (m.waterTemp - m.roomTemp) * COOLING_PER_H * dt;
      left -= dt;
    }

    m.targetFlowLph = cfg.pump.targetFlowLph;
    m.flowLph = Math.round(cfg.pump.targetFlowLph * (1 + 0.004 * Math.sin(now / 47_000)));
    m.aerationOn = cfg.aeration.mode === "on" || (cfg.aeration.windows ?? []).some((w: any) => inWindow(w, minute));
    m.uvOn = cfg.uv.windows.some((w: any) => inWindow(w, minute));
    if (m.uvOn) m.uvLampHoursLeft -= hours;

    const { volumeL } = snapshotFrom(control.node_id, this.file.nodes, this.file.processes).equipment;
    const dailyL = (volumeL * cfg.waterChange.dailyPercent) / 100;
    m.dosePerSlotL = dailyL / Math.max(1, cfg.waterChange.times.length);
    m.waterChangeToday = { planL: Math.round(dailyL * 10) / 10, doneL: Math.round(m.dosePerSlotL * cfg.waterChange.times.filter((t: string) => toMinute(t) <= minute).length * 10) / 10 };
    m.freshTotalL += (dailyL * hours) / 24;
    for (const c of m.cartridges ?? []) {
      c.leftL = Math.max(0, c.leftL - (dailyL * hours) / 24);
      c.percent = Math.round((c.leftL / c.capacityL) * 1000) / 10;
      c.daysLeft = dailyL > 0 ? Math.round(c.leftL / dailyL) : null;
    }
    const wq = this.process("aquarium-water-quality");
    if (wq && this.file.drift.no3) wq.metrics.no3 = Math.round((wq.metrics.no3 + (this.file.drift.no3 * hours) / 24) * 1000) / 1000;

    const snap = snapshotFrom(control.node_id, this.file.nodes, this.file.processes);
    m.values = sampleValues(snap);
    m.maintenance = maintenanceItems({
      elements: liveElements(snap, control.config.gauges ?? {}, { light: this.process("aquarium-light-control"), dosing: this.process("aquarium-nutrient-dosing") } as any),
      control,
      dosing: this.process("aquarium-nutrient-dosing") ?? null,
      cloggingRate: 0.35,
      now,
    });
  }

  /** The object as the link carries it. */
  async object(now: number): Promise<any> {
    this.step(now);
    const { drift } = this.file;
    // the last days' curves of what drifts, back from the value now
    const series = {
      query: async (keys: string[], from: number, to: number) =>
        Object.fromEntries(
          keys.map((key) => {
            const id = key.split(":")[2].split(".")[0];
            const value = this.process("aquarium-control").metrics.values[`${id}.main`];
            if (!drift[id] || typeof value !== "number") return [key, []];
            const points = [];
            for (let t = from; t <= to; t += WARM_STEP_MS) points.push({ t, v: value - (drift[id] * (to - t)) / DAY_MS });
            return [key, points];
          }),
        ),
    };
    const control = this.process("aquarium-control");
    const system = { nodes: this.file.nodes, processes: this.file.processes };
    const { processIds: _ids, ...d } = (await aquariumLink(series).describe(control, system)) as any;
    const state = this.file.issues.some((i) => i.type === "error") ? "error" : this.file.issues.length > 0 ? "warning" : "ok";
    return { ...d, key: `process:${control.id}`, kind: "aquarium", place: this.file.nodes.find((n) => n.id === control.node_id).location, state, issues: this.file.issues, data: system };
  }

  /** Makes a change that came over the link; throws what is wrong with it. */
  apply(change: any, now: number): void {
    const p = this.file.processes.find((x) => x.id === change.processId);
    if (!p) throw new Error("no such process");
    const { sections, action, params } = change.payload;
    if (change.operation === "config") {
      const heater = sections.heater;
      if (heater && heater.onBelow >= heater.offAbove) throw new Error("the heater must switch on below the temperature it switches off at");
      p.config = { ...p.config, ...sections };
      p.config_stamps = { ...(p.config_stamps ?? {}), ...Object.fromEntries(Object.keys(sections).map((s) => [s, { at: new Date(now).toISOString(), by: null }])) };
      return;
    }
    const m = p.metrics;
    if (action === "cartridgeReplaced") {
      const c = m.cartridges[params.index];
      const capacityL = withControlDefaults(p.config).cartridge.list[params.index]?.capacityL ?? c.capacityL;
      Object.assign(c, { capacityL, leftL: capacityL, setupNeeded: false, zone: "ok" });
    } else if (action === "uvLampReplaced") m.uvLampHoursLeft = withControlDefaults(p.config).uv.lampLifeHours;
    else if (action === "filterCleaned") Object.assign(m, { clogPercent: 0, filterCleanedAt: new Date(now).toISOString() });
    else if (action === "cylinderReplaced") Object.assign(m, { refillAt: new Date(now).toISOString(), storageKgLeft: 2, daysLeft: 90 });
    else throw new Error(`unknown command "${action}"`);
  }

  online(now: number): boolean {
    const c = this.file.channel;
    return !c || Math.floor(now / 60_000) % c.everyMinutes < c.upMinutes;
  }
}
