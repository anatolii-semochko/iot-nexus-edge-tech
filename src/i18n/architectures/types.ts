import type { CapStatus } from "../capabilities";
import type { FSource } from "../factory/types";

/** A link inside the section: the page without the locale prefix, an anchor where it points into a page. */
export interface ArchLink {
  label: string;
  to: string;
}

/** The roles' small schemes (the hub's rows, the home page's block). */
export type RoleKey = "standalone" | "controller" | "supervised" | "gateway" | "multisite";

/** The pages under /architectures/ (the hub's own content aside). */
export type ArchPageKey = "standalone" | "controller" | "supervised" | "gateway" | "multisite" | "reliability" | "network-security";

/** The figures the pages draw (SVG, src/components/architectures/). */
export type ArchFigureKey = "site" | "star" | "command" | "stack" | "zones" | "bridge" | "sites" | "segments";

/** A figure's words: each figure takes the keys it draws (the component's comment lists them). */
export type FigureLabels = Record<string, string>;

/** The Architectures hub (/architectures/). */
export interface ArchHub {
  title: string;
  description: string;
  eyebrow: string;
  slogan: string;
  lead: string;
  pictureAlt: string;
  status: Record<CapStatus, string>;
  roles: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { key: RoleKey; name: string; status: CapStatus; text: string; to?: string }[];
    soon: string;
  };
  /** From simple to complex: the same platform, four sizes of a system. */
  ladder: { eyebrow: string; title: string; lead: string; steps: { tag: string; title: string; text: string; to: string }[] };
  security: { eyebrow: string; title: string; text: string; link: ArchLink };
  /** The home page's block-link to the hub. */
  home: { eyebrow: string; title: string; text: string; more: string; roles: Record<RoleKey, string> };
  sourcesTitle: string;
  sources: FSource[];
}

/** A page's section: its text, an optional figure, the cross-links (anchors of the other pages). */
export interface ArchSection {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  points?: string[];
  figure?: ArchFigureKey;
  /** A 3D picture of the section (ArchitecturePage.astro's sectionPics); `alt` describes it. */
  picture?: "offline" | "ai" | "hardware" | "ports" | "rights" | "writes" | "remote" | "crypt" | "backup" | "levels" | "scale" | "gone" | "agents" | "uns" | "maps" | "timing" | "link" | "broker" | "scada" | "agent" | "stopped" | "segmentOffline" | "double";
  /** A small table, shown open; `{date}` in the caption is the day of the measurement. */
  table?: { caption: string; date: string; cols: string[]; rows: string[][] };
  /** A line under the points. */
  note?: string;
  cards?: { title: string; text: string; to?: string }[];
  alt?: string;
  see?: ArchLink[];
}

/** A page of the section (/architectures/<page>/). */
export interface ArchPage {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  pictureAlt: string;
  back: string;
  status: Record<CapStatus, string>;
  /** The page's own table of contents (the anchors of its sections). */
  contents: string;
  sections: ArchSection[];
  figures: Partial<Record<ArchFigureKey, FigureLabels>>;
  nexus: { eyebrow: string; title: string; lead: string; items: { status: CapStatus; text: string }[]; links: ArchLink[] };
  sourcesTitle: string;
  sources: FSource[];
}

export interface ArchitecturesContent {
  hub: ArchHub;
  standalone: ArchPage;
  controller: ArchPage;
  supervised: ArchPage;
  gateway: ArchPage;
  multisite: ArchPage;
  reliability: ArchPage;
  "network-security": ArchPage;
}

/** The locale files (the reliability page lives in its own, reliability.ts). */
export type ArchBase = Omit<ArchitecturesContent, "reliability">;

/** The pages of the section's second stage (2026-12-19), kept in their own files (more-<lang>.ts). */
export type ArchMore = Pick<ArchitecturesContent, "gateway" | "multisite">;
