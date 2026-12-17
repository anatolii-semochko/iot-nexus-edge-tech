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
  list: { eyebrow: string; title: string; lead: string; more: string; items: { name: string; status: CapStatus; text: string; to?: string }[] };
  sourcesTitle: string;
  sources: FSource[];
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

/** The Modbus page (/protocols/modbus/). */
export interface ModbusPage {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  back: string;
  status: Record<CapStatus, string>;
  sections: { id: string; eyebrow: string; title: string; paragraphs: string[]; points?: string[]; figure?: "frames" | "bus"; alt?: string }[];
  frames: FrameLabels;
  bus: BusLabels;
  nexus: { eyebrow: string; title: string; lead: string; items: { status: CapStatus; text: string }[]; links: ProtocolLink[] };
  sourcesTitle: string;
  sources: FSource[];
}

export interface ProtocolsContent {
  hub: ProtocolsHub;
  modbus: ModbusPage;
}
