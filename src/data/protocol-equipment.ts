// The typical equipment of the protocols' pages (/protocols/<page>/#equipment) - what is the same in every
// language: the model, its maker, what it speaks, the links, the picture. The words - i18n/protocols/<lang>.ts
// (`equipment.items`, by key). A photo only where the site may show it, with its credit; without one the card
// has a figure of our own (`figure`).
import type { ImageMetadata } from "astro";
import type { EquipmentKey } from "../i18n/protocols/types";
import umg604 from "../assets/equipment/janitza-umg-604-pro.webp";
import umg96 from "../assets/equipment/janitza-umg-96-pa.webp";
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
  photo?: ImageMetadata;
  figure?: "gateway" | "plc";
}

export const EQUIPMENT: Record<EquipmentKey, EquipmentModel> = {
  umg604: { name: "Janitza UMG 604-PRO", maker: "Janitza electronics GmbH", speaks: ["Modbus TCP", "Modbus RTU"], url: "https://www.janitza.com/en/products/umg-604-pro", library: "node-grid-meter", demo: true, photo: umg604 },
  umg96: { name: "Janitza UMG 96-PA", maker: "Janitza electronics GmbH", speaks: ["Modbus RTU", "RS-485"], url: "https://www.janitza.com/en/products/umg-96-pa", library: "node-power-meter", demo: true, photo: umg96 },
  tripower: { name: "SMA Sunny Tripower 10.0", maker: "SMA Solar Technology AG", speaks: ["Modbus TCP", "SunSpec"], url: "https://www.sma.de/en/products/solarinverters/sunny-tripower-80-100", library: "node-pv-inverter", demo: true, photo: tripower },
  mgate: { name: "Moxa MGate MB3170", maker: "Moxa Inc.", speaks: ["Modbus RTU / ASCII", "Modbus TCP"], url: "https://www.moxa.com/en/products/industrial-edge-connectivity/protocol-gateways/modbus-tcp-gateways/mgate-mb3170-mb3270-series", demo: false, figure: "gateway" },
  openplc: { name: "OpenPLC Runtime", maker: "Autonomy Logic", speaks: ["Modbus TCP", "IEC 61131-3"], url: "https://autonomylogic.com/", library: "process-drying-oven", demo: true, figure: "plc" },
};
