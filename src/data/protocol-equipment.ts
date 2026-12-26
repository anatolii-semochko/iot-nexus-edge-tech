// The typical equipment of the protocols' pages (/protocols/<page>/#equipment) - what is the same in every
// language: the model, its maker, what it speaks, the links, the picture. The words - i18n/protocols/<lang>.ts
// (`equipment.items`, by key). A photo only where the site may show it, with its credit; without one the card
// has a figure of our own (`figure`).
import type { ImageMetadata } from "astro";
import type { EquipmentKey } from "../i18n/protocols/types";
import umg604 from "../assets/equipment/janitza-umg-604-pro.webp";
import umg96 from "../assets/equipment/janitza-umg-96-pa.webp";
import controlNode from "../assets/equipment/nexus-edge-control-node.webp";
import wago837 from "../assets/equipment/wago-750-837.webp";
import ignitionOpcua from "../assets/equipment/ignition-opcua.webp";
import ignitionSparkplug from "../assets/equipment/ignition-sparkplug.webp";
import tripower from "../assets/equipment/sma-sunny-tripower-10.webp";

export interface EquipmentModel {
  name: string;
  maker: string;
  speaks: string[];
  url: string;
  /** The Library's page of the node type / process it is the reference of. */
  library?: string;
  /** Stands behind a device of the demo (the "In the demo" badge). */
  demo: boolean;
  /** Our own hardware: its badge, `url` - a page of the site. */
  own?: boolean;
  photo?: ImageMetadata;
  figure?: "gateway" | "plc" | "adapter" | "scada" | "broker" | "wifi" | "tree" | "client";
}

/** Screenshots of other programs with the demo's values, taken by us (Ignition 8.3, the gateway's OPC Quick Client). */
export const SHOTS = { ignitionSparkplug, ignitionOpcua };

export const EQUIPMENT: Record<EquipmentKey, EquipmentModel> = {
  umg604: { name: "Janitza UMG 604-PRO", maker: "Janitza electronics GmbH", speaks: ["Modbus TCP", "Modbus RTU"], url: "https://www.janitza.com/en/products/umg-604-pro", library: "node-grid-meter", demo: true, photo: umg604 },
  umg96: { name: "Janitza UMG 96-PA", maker: "Janitza electronics GmbH", speaks: ["Modbus RTU", "RS-485"], url: "https://www.janitza.com/en/products/umg-96-pa", library: "node-power-meter", demo: true, photo: umg96 },
  tripower: { name: "SMA Sunny Tripower 10.0", maker: "SMA Solar Technology AG", speaks: ["Modbus TCP", "SunSpec"], url: "https://www.sma.de/en/products/solarinverters/sunny-tripower-80-100", library: "node-pv-inverter", demo: true, photo: tripower },
  mgate: { name: "Moxa MGate MB3170", maker: "Moxa Inc.", speaks: ["Modbus RTU / ASCII", "Modbus TCP"], url: "https://www.moxa.com/en/products/industrial-edge-connectivity/protocol-gateways/modbus-tcp-gateways/mgate-mb3170-mb3270-series", demo: false, figure: "gateway" },
  openplc: { name: "OpenPLC Runtime", maker: "Autonomy Logic", speaks: ["Modbus TCP", "IEC 61131-3"], url: "https://autonomylogic.com/", library: "process-drying-oven", demo: true, figure: "plc" },
  controlNode: { name: "Raspberry Control Board", maker: "Nexus Edge", speaks: ["CAN 2.0", "CANopen"], url: "/hardware/control-unit/", library: "node-control-node", demo: false, own: true, photo: controlNode },
  pcanUsb: { name: "PEAK PCAN-USB", maker: "PEAK-System Technik GmbH", speaks: ["CAN 2.0 A / B", "USB"], url: "https://www.peak-system.com/products/hardware/external-pc-interfaces/pcan-usb/", demo: false, figure: "adapter" },
  wago837: { name: "WAGO 750-837", maker: "WAGO GmbH & Co. KG", speaks: ["CANopen", "IEC 61131-3"], url: "https://www.wago.com/global/plcs-%E2%80%93-controllers/controller-canopen/p/750-837", demo: false, photo: wago837 },
  ignition: { name: "Ignition + MQTT Engine", maker: "Inductive Automation, Cirrus Link", speaks: ["MQTT", "Sparkplug B"], url: "https://inductiveautomation.com/ignition/", demo: false, figure: "scada" },
  mosquitto: { name: "Eclipse Mosquitto", maker: "Eclipse Foundation", speaks: ["MQTT 5.0", "MQTT 3.1.1"], url: "https://mosquitto.org/", demo: true, figure: "broker" },
  shelly3em: { name: "Shelly 3EM Gen3", maker: "Shelly", speaks: ["MQTT", "Wi-Fi"], url: "https://shelly-api-docs.shelly.cloud/gen2/Devices/Gen3/Shelly3EMG3", demo: false, figure: "wifi" },
  s71500: { name: "Siemens SIMATIC S7-1500", maker: "Siemens AG", speaks: ["OPC UA", "PROFINET"], url: "https://www.siemens.com/en-us/products/simatic/s7-1500/", demo: false, figure: "tree" },
  uaexpert: { name: "UaExpert", maker: "Unified Automation GmbH", speaks: ["OPC UA"], url: "https://www.unified-automation.com/products/development-tools/uaexpert.html", demo: false, figure: "client" },
  ignitionUa: { name: "Ignition", maker: "Inductive Automation", speaks: ["OPC UA"], url: "https://inductiveautomation.com/ignition/", demo: false, figure: "scada" },
};
