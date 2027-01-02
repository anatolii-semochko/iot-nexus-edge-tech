// The engineers' page (/engineers/): the links into the core's code, the code samples, the commands. The samples follow the core's own
// files: `node` - devices/nodes/air-compressor/node.yaml (shortened), `contract` - devices/standalone/sensor/flow-rate, `process` - the calls of
// apps/orchestrator/src/apiClient.ts, `api` - apps/api/src/apiPlugins.ts (ApiPluginContext), `ui` - apps/ui/src/processTypeRegistry.js.
import type { KitKey, SampleKey, StartKey } from "../i18n/engineers/types";

// in the order of the home page's six layers: where the layer is explained, its code in the core
export const LAYERS: { to: string; code: string }[] = [
  { to: "/platform/#devices", code: "devices/nodes" },
  { to: "/protocols/", code: "apps/device-service" },
  { to: "/platform/#model", code: "apps/api" },
  { to: "/platform/#bus", code: "apps/messaging-gateway" },
  { to: "/processes/", code: "apps/orchestrator" },
  { to: "/ai-control/", code: "apps/ui" },
];

// `source` - a file in the core's repository: the sample's own whole one (`whole`) or a like one
export const SAMPLES: { key: SampleKey; file: string; source: string; whole?: boolean; code: string }[] = [
  {
    key: "node",
    file: "plugins/nodes/air-compressor/node.yaml",
    source: "devices/nodes/air-compressor/node.yaml",
    whole: true,
    code: `nodeType: air-compressor
bus:
  type: canopen
canopen:
  objects:
    pressure: { index: 0x2001, dataType: int16, scale: 0.01 }   # bar
    power:    { index: 0x2002, dataType: int16, scale: 0.01 }   # kW
    relay:    { index: 0x2003, dataType: bool, writable: true }
supports: [pressure, power, relay]`,
  },
  {
    key: "contract",
    file: "plugins/devices/flow-rate/contract.schema.ts",
    source: "devices/standalone/sensor/flow-rate/contract.schema.ts",
    whole: true,
    code: `export const flowRateContract = {
  deviceType: 'flow-rate',
  readOnly: true,
  valueType: 'Float32',
  units: 'l/min',
  description: 'Volume flow measurement',
}`,
  },
  {
    key: "process",
    file: "plugins/valve-control/process.ts",
    source: "devices/processes/example-threshold-monitor/process.ts",
    code: `export default function (register, { apiClient, wem }) {
  register("valve-control", async (process) => {
    const { sensorId, valveId, target, band } = process.config;
    const { value } = await apiClient.getDevice(sensorId);
    const lost = value == null || !Number.isFinite(Number(value));

    await apiClient.setWarning(process.id, lost);
    await apiClient.syncMessages(process.id, "warning", lost
      ? [{ code: "no_reading", level: 1, ...wem("No temperature reading") }]
      : []);
    if (lost) return;

    const t = Number(value);
    await apiClient.setMetrics(process.id, { temperature: t });
    if (t < target - band) await apiClient.setDeviceAuto(valveId, true);
    if (t > target + band) await apiClient.setDeviceAuto(valveId, false);
  }, { intervalMs: 5000 });
}`,
  },
  {
    key: "api",
    file: "plugins/valve-control/api.ts",
    source: "devices/processes/heating-control/api.ts",
    code: `const SCHEMA = {
  type: "object",
  required: ["sensorId", "valveId", "target", "band"],
  properties: {
    sensorId: { type: "integer" },
    valveId: { type: "integer" },
    target: { type: "number", minimum: 5, maximum: 30 },
    band: { type: "number", minimum: 0.1, maximum: 3 },
  },
};

export default async function (app, { registerConfigSchema }) {
  registerConfigSchema("valve-control", SCHEMA);
}`,
  },
  {
    key: "ui",
    file: "plugins/valve-control/ui/register.js",
    source: "devices/processes/weather-control/ui/register.js",
    code: `import { processTypeRegistry } from 'src/processTypeRegistry'
import ValvePanel from './ValvePanel'

processTypeRegistry.registerPanel('valve-control', ValvePanel)`,
  },
];

// a Dashboard component of one's own - apps/ui/src/dashboardRegistry.js
export const DASHBOARD_SAMPLE = {
  file: "plugins/valve-control/ui/register.js",
  source: "apps/ui/src/dashboardRegistry.js",
  code: `import { dashboardRegistry } from 'src/dashboardRegistry'
import ValveView from './ValveView'
import ValveAvatar from './ValveAvatar'

dashboardRegistry.registerComponent({
  key: 'valve.panel',
  title: 'Valve control',
  processKind: 'valve-control',
  Component: ValveView,
  avatars: [{ key: 'now', title: 'Temperature now', Component: ValveAvatar }],
})`,
};

export const KIT: { key: KitKey; names: string[] }[] = [
  { key: "read", names: ["getDevice", "getDeviceValues"] },
  { key: "write", names: ["setDeviceAuto"] },
  { key: "show", names: ["setMetrics", "declareSeries"] },
  { key: "alarm", names: ["setWarning", "setCritical", "syncMessages", "logEvents", "wem"] },
  { key: "time", names: ["intervalMs", "stepDue", "onDeviceEvent"] },
  { key: "load", names: ["compute", "cachedRead"] },
  { key: "simulate", names: ["simulateDevice", "simulateDevices"] },
  { key: "config", names: ["registerConfigSchema", "completeCommand"] },
  { key: "ai", names: ["registerAiTool", "registerAiAction"] },
  { key: "uiParts", names: ["ArcGauge", "SeriesChart", "UnitPopup", "useProcessLiveState"] },
  { key: "ui", names: ["processTypeRegistry", "deviceTypeRegistry", "dashboardRegistry"] },
];

// moving to another version of the core (#versions): a copy of the database, then the tag
export const UPDATE = `cd my-project
docker compose exec -T postgres sh -c \\
  'pg_dump -Fc -U "$POSTGRES_USER" "$POSTGRES_DB"' > before-update.dump

cd ../rasbora
git fetch --tags
git checkout v2.0.0

cd ../my-project
make up-all`;

export const COMMANDS: Record<StartKey, string> = {
  clone: "git clone https://github.com/anatolii-semochko/rasbora.git\ncd rasbora",
  create: "make new-project",
  process: "make add-process-kind KIND=example-threshold-monitor \\\n  TARGET=../my-project NEW_KIND=pressure-guard",
  run: "cd ../my-project\nmake up-all",
  add: "",
};
