import os from "node:os";
/**
 * "demo-control-node" process kind - the demo's stand-in for the Raspberry Control Node board (iot
 * AGENTS_TO_DO.md 2027-01-02): a demo server has no CAN bus and no board, so this process writes what the
 * board would report - the cabinet's temperature and humidity (AHT20), the 5 V supply (INA226), the fan, the
 * LEDs, the heartbeat - into the node's virtual devices. The real `control-node` process (the aquarium's
 * plugin) reads them and commands the fan, as it does on a Raspberry Pi.
 *
 * The values hang together: the computer's real load -> the supply's power -> the cabinet's heat, less what
 * the fan carries away; warmer air - a lower relative humidity; a higher current - a slightly lower voltage.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- the orchestrator's types live in the Rasbora package, not importable from a project's plugin (demo-maintenance - the same).
type Any = any;

// the process's config: the devices by role (migration 124) and the model's figures
export const DEFAULTS = {
  // the board reports every 1 - 2 s; the control-node process takes a reading older than 10 s as absent
  stepMs: 3000,
  timeZone: "Europe/Berlin",
  // the room: the day's mean and swing, its warmest hour; the dew-point of its air
  roomC: 22,
  roomSwingC: 1.5,
  warmestHour: 16,
  dewPointC: 11.5,
  // the computer on the 5 V rail: idle and at the full load, W; the supply without a load, V; its resistance, ohm
  idleW: 3.2,
  fullW: 7.5,
  openV: 5.14,
  sourceOhm: 0.045,
  // degrees over the room per watt - the fan still / at full speed; the cabinet's time constant
  stillCPerW: 2.3,
  fanCPerW: 0.9,
  warmUpS: 600,
  // the fan's pace, % per second
  fanRampPerS: 8,
};

export interface State {
  temperature: number;
  fanDuty: number;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const round = (v: number, d: number) => Math.round(v * 10 ** d) / 10 ** d;
// the water vapour's saturation pressure, hPa (Magnus)
const saturation = (c: number) => 6.112 * Math.exp((17.62 * c) / (243.12 + c));

/** One step of the model: `load` 0..1, `hour` of the day, the commanded fan speed, %, `seconds` since the last one. */
export function step(prev: State | null, load: number, hour: number, command: number, seconds: number, cfg = DEFAULTS) {
  const room = cfg.roomC + cfg.roomSwingC * Math.cos(((hour - cfg.warmestHour) / 24) * 2 * Math.PI);
  const watts = cfg.idleW + (cfg.fullW - cfg.idleW) * clamp(load, 0, 1);
  const pace = cfg.fanRampPerS * seconds;
  const target = clamp(command, 0, 100);
  const fanDuty = prev ? prev.fanDuty + clamp(target - prev.fanDuty, -pace, pace) : target;
  const settled = room + watts * (cfg.stillCPerW + ((cfg.fanCPerW - cfg.stillCPerW) * fanDuty) / 100);
  const temperature = prev ? prev.temperature + (settled - prev.temperature) * (1 - Math.exp(-seconds / cfg.warmUpS)) : settled;
  const current = watts / cfg.openV;
  const voltage = cfg.openV - current * cfg.sourceOhm;
  return {
    temperature,
    fanDuty,
    humidity: clamp((100 * saturation(cfg.dewPointC)) / saturation(temperature), 5, 99),
    voltage,
    current,
    power: voltage * current,
  };
}

const hourIn = (timeZone: string, at: Date): number => {
  const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .format(at)
    .split(":")
    .map(Number);
  return h + m / 60;
};

export default function registerDemoControlNode(register: Any, { apiClient, logger }: Any): void {
  const states = new Map<number, State & { at: number; startedAt: number }>();

  register("demo-control-node", async (process: Any) => {
    const cfg = { ...DEFAULTS, ...process.config };
    const now = Date.now();
    const prev = states.get(process.id);
    if (prev && now - prev.at < cfg.stepMs) return;

    const { values } = await apiClient.getDeviceValues([cfg.fanDeviceId]);
    const command = Number(values?.[cfg.fanDeviceId]?.value);
    const load = os.loadavg()[0] / Math.max(1, os.cpus().length);
    const next = step(prev ?? null, load, hourIn(cfg.timeZone, new Date(now)), Number.isFinite(command) ? command : 0, prev ? (now - prev.at) / 1000 : 0, cfg);
    const startedAt = prev?.startedAt ?? now;
    states.set(process.id, { temperature: next.temperature, fanDuty: next.fanDuty, at: now, startedAt });

    const readings: [unknown, unknown][] = [
      [cfg.temperatureDeviceId, round(next.temperature, 1)],
      [cfg.humidityDeviceId, round(next.humidity, 1)],
      [cfg.voltageDeviceId, round(next.voltage, 3)],
      [cfg.currentDeviceId, round(next.current, 3)],
      [cfg.powerDeviceId, round(next.power, 2)],
      [cfg.fanDutyDeviceId, Math.round(next.fanDuty)],
      [cfg.fanFailsafeDeviceId, false],
      [cfg.heartbeatDeviceId, Math.round((now - startedAt) / 1000)],
      // all is well: the green LED, the others and the buzzer off
      [cfg.ledGreenDeviceId, true],
      [cfg.ledYellowDeviceId, false],
      [cfg.ledRedDeviceId, false],
      [cfg.buzzerDeviceId, false],
      [cfg.muteDeviceId, false],
    ];
    const { results } = await apiClient.simulateDevices(
      readings.filter(([id]) => typeof id === "number").map(([id, value]) => ({ id, value })),
    );
    const failed = results.filter((r: Any) => !r.ok);
    if (failed.length > 0) logger.warn({ processId: process.id, failed }, "demo-control-node: readings refused");
  });
}
