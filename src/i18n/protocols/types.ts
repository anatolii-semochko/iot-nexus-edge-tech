import type { CapStatus } from "../capabilities";
import type { FSource } from "../factory/types";

export interface ProtocolLink {
  label: string;
  to: string;
}

/** The Buses and protocols hub (/protocols/). */
export interface ProtocolsHub {
  title: string;
  description: string;
  eyebrow: string;
  slogan: string;
  lead: string;
  status: Record<CapStatus, string>;
  layers: { eyebrow: string; title: string; lead: string; items: { name: string; text: string }[] };
  /** ISA-95's levels (the hub's map): each level - its name, what runs there, the protocols that connect it. */
  levels: { eyebrow: string; title: string; lead: string; alt: string; labels: IsaLabels; note: string };
  list: { eyebrow: string; title: string; lead: string; items: { name: string; status: CapStatus; text: string; to?: string }[] };
  sourcesTitle: string;
  sources: FSource[];
}

/** The ISA-95 map's words: a row per level (4 - the top), the columns' heads, the Rasbora bracket. */
export interface IsaLabels {
  level: string;
  what: string;
  protocols: string;
  nexus: string;
  rows: { name: string; what: string; protocols: string }[];
}

/** A figure's labels (the SVG's own words, by locale). */
export interface FrameLabels {
  rtu: string;
  tcp: string;
  address: string;
  fn: string;
  data: string;
  crc: string;
  mbap: string;
  silence: string;
  bytes: string;
  max: string;
}

export interface BusLabels {
  master: string;
  device: string;
  terminator: string;
  bias: string;
  pair: string;
  ground: string;
}

/** The MQTT / Sparkplug B figure's words: the three parties and the messages between them. */
export interface SparkplugLabels {
  node: string;
  broker: string;
  host: string;
  connect: string;
  birth: string;
  data: string;
  command: string;
  lost: string;
  death: string;
  topic: string;
}

/** The OPC UA figure's words: the address space's node classes and a client's services. */
export interface OpcuaLabels {
  server: string;
  client: string;
  folder: string;
  variable: string;
  browse: string;
  read: string;
  subscribe: string;
  write: string;
}

/** The CAN frame figure's words. */
export interface CanFrameLabels {
  identifier: string;
  data: string;
  arbitration: string;
  bits: string;
  note: string;
}

/** The CAN bus figure's words. */
export interface CanBusLabels {
  gateway: string;
  node: string;
  drive: string;
  io: string;
  pair: string;
  levels: string;
}

export type FigureKey = "frames" | "bus" | "sparkplug" | "opcua" | "canframe" | "canbus";

/** A model of the typical equipment (data/protocol-equipment.ts). */
export type EquipmentKey = "umg604" | "umg96" | "tripower" | "mgate" | "openplc" | "controlNode" | "pcanUsb" | "wago837" | "ignition" | "mosquitto" | "shelly3em" | "s71500" | "uaexpert" | "ignitionUa";

/** The page's typical equipment: the cards' words by model, a screenshot of the demo under them. */
export interface EquipmentBlock {
  eyebrow: string;
  title: string;
  lead: string;
  demoLabel: string;
  photoLabel: string;
  makerLabel: string;
  libraryLabel: string;
  /** The badge and the link of our own hardware, where the page shows it. */
  ownLabel?: string;
  ownLinkLabel?: string;
  items: { key: EquipmentKey; kind: string; text: string }[];
  /** `name` - the guide's screenshot (/docs-screens/<name>-light.webp), `to` - where a click leads; or `image` - a
      picture of our own (data/protocol-equipment.ts SHOTS), opened in full by a click. */
  shot?: { name?: string; to?: string; image?: "ignitionSparkplug" | "ignitionOpcua"; alt: string; caption: string };
}

/** A protocol's page (/protocols/<page>/): its sections, its figures' words, what Rasbora does with it. */
export interface ProtocolPage {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  /** The alt text of the page's 3D picture, where it has one (proto-<page>). */
  pictureAlt?: string;
  back: string;
  status: Record<CapStatus, string>;
  sections: { id: string; eyebrow: string; title: string; paragraphs: string[]; cards?: { name: string; text: string }[]; faults?: { sign: string; cause: string }[]; points?: string[]; figure?: FigureKey; alt?: string }[];
  equipment?: EquipmentBlock;
  frames?: FrameLabels;
  bus?: BusLabels;
  sparkplug?: SparkplugLabels;
  opcua?: OpcuaLabels;
  canframe?: CanFrameLabels;
  canbus?: CanBusLabels;
  nexus: { eyebrow: string; title: string; lead: string; items: { status: CapStatus; text: string }[]; links: ProtocolLink[] };
  sourcesTitle: string;
  sources: FSource[];
}

/** The Modbus page (/protocols/modbus/). */
export type ModbusPage = ProtocolPage & { pictureAlt: string; frames: FrameLabels; bus: BusLabels };

/** The pages under /protocols/ (the hub's own content aside). */
export type ProtocolPageKey = "modbus" | "mqtt" | "opcua" | "can";

export interface ProtocolsContent {
  hub: ProtocolsHub;
  modbus: ModbusPage;
  mqtt: ProtocolPage;
  opcua: ProtocolPage;
  can: ProtocolPage;
}
