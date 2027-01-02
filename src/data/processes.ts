// The processes' page (/processes/): the Library's kinds by group (Rasbora devices/processes/, names as in the interface), what
// each task leads to, a complete process as the code sample - the same calls as the Library's template (example-threshold-monitor).
import type { LibGroup, TaskKey } from "../i18n/processes";

export const LIB: Record<LibGroup, [slug: string, name: string][]> = {
  energy: [["energy-field", "Energy Field"], ["energy-grid", "Energy Grid"], ["energy-ledger", "Energy Ledger"]],
  heating: [["heating-control", "Heating Control"], ["heating-planner", "Heating Planner"], ["weather-control", "Weather Control"]],
  shop: [["machining", "Machining"], ["anodizing-line", "Anodizing Line"], ["drying-oven", "Drying Oven"], ["quality-control", "Quality Control"], ["chem-wastewater", "Chemistry and Wastewater"], ["shop-utilities", "Shop Utilities"], ["metal-shop", "Metal Shop"]],
  outside: [["modbus-server", "Modbus TCP Server"], ["opcua-server", "OPC UA Server"], ["sparkplug-b", "Sparkplug B Edge Node"], ["canopen-device", "CANopen Device"], ["central-wish", "Central Wish"], ["remote-system", "Remote System"]],
  other: [["ai-analyzer", "AI Analyzer"], ["example-threshold-monitor", "Threshold Monitor (template)"]],
};
export const TASKS: { key: TaskKey; to: string; name: string }[] = [
  { key: "hold", to: "/library/process-heating-control/", name: "Heating Control" },
  { key: "plan", to: "/solutions/aquarium/light/", name: "Aquarium Light" },
  { key: "forecast", to: "/heating-planning/", name: "Heating Planner" },
  { key: "sequence", to: "/library/process-anodizing-line/", name: "Anodizing Line" },
  { key: "account", to: "/library/process-energy-ledger/", name: "Energy Ledger" },
  { key: "guard", to: "/library/process-example-threshold-monitor/", name: "Threshold Monitor" },
  { key: "outside", to: "/architectures/gateway/", name: "OPC UA, Modbus, Sparkplug B" },
  { key: "look", to: "/library/process-ai-analyzer/", name: "AI Analyzer" },
];
export const SAMPLE = `export default function (register, { apiClient, wem }) {
  register("tank-guard", async (process) => {
    const { deviceId, max } = process.config;
    const device = await apiClient.getDevice(deviceId);
    const level = Number(device.value);
    const high = level > max;

    await apiClient.setMetrics(process.id, { level });
    await apiClient.setCritical(process.id, high);
    await apiClient.syncMessages(process.id, "error", high
      ? [{ code: "level_high", level: 1,
           ...wem("Level {{level}} is above {{max}}", { level, max }) }]
      : []);
  });
}`;
