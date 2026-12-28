// The installations of the renovators' architecture scheme - the page and the slides (texts: i18n/renovators).
import type { SchemeFloor } from "../components/ArchitectureScheme.astro";

export const RENOVATOR_FLOORS: SchemeFloor[] = [
  {
    key: "air",
    items: [
      {
        key: "compressor",
        nodes: [
          { key: "machine", icon: "node-control-node", devices: ["pressure:gauge-pressure", "temperature", "current", "relay"] },
          { key: "meter", icon: "node-power-meter", devices: ["power", "energy"] },
          { key: "vibration", icon: "frequency", later: true },
        ],
      },
      { key: "compressor-2", nodes: [{ key: "controller", icon: "node-air-compressor", devices: ["pressure:gauge-pressure", "power", "relay"] }, { key: "vibration", icon: "frequency", later: true }] },
    ],
  },
  {
    key: "hall",
    items: [
      {
        key: "moulding",
        nodes: [
          { key: "machine", icon: "node-cnc-machine", devices: ["cycle:frequency", "temperature"] },
          { key: "meter", icon: "node-power-meter", devices: ["power", "energy"] },
          { key: "water", icon: "node-process-chiller", devices: ["flow:flow-rate", "temperature"] },
        ],
      },
      { key: "press", nodes: [{ key: "hydraulics", icon: "node-control-node", devices: ["pressure:gauge-pressure", "temperature", "current"] }, { key: "meter", icon: "node-power-meter", later: true }] },
      { key: "dryer", nodes: [{ key: "oven", icon: "node-drying-oven", devices: ["temperature", "heater", "humidity", "relay"] }] },
    ],
  },
  {
    key: "plant",
    items: [
      {
        key: "boilers",
        nodes: [
          { key: "boiler", icon: "heater", devices: ["temperature", "relay"] },
          { key: "circuits", icon: "node-buffer-tank", devices: ["temperature", "pump:pump-power", "valve"] },
          { key: "heat", icon: "thermal-power", devices: ["heatPower:thermal-power", "flow:flow-rate"] },
        ],
      },
      { key: "pumps", nodes: [{ key: "pumps", icon: "pump-power", devices: ["pressure:gauge-pressure", "flow:flow-rate", "level", "current"] }, { key: "drive", icon: "speed", later: true }] },
    ],
  },
];
