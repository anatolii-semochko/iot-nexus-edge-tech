// The hardware pages (/hardware/stm32/, /hardware/esp32/, /hardware/raspberry-pi/; 2026-11-07): what each
// piece of hardware is, its specifications and datasheets, its interfaces and uses, the variants, its job
// in Nexus Edge (views/Hardware.astro). The pictures - src/assets/hardware/<key>.webp (the user's, trimmed;
// the dirty backgrounds whitened). English is the source.

export type HardwarePage = "stm32" | "esp32" | "raspberry-pi";

/** A picture: its file's key in src/assets/hardware/, what it shows. */
export interface HardwareImage {
  key: string;
  alt: string;
  caption?: string;
}

export interface HardwareSection {
  id?: string;
  title: string;
  paragraphs?: string[];
  points?: string[];
  // short names in a row (the interfaces)
  chips?: string[];
  // beside the text (on the right)
  images?: HardwareImage[];
  // under the text, as wide as its column (a pinout, a chart - large to be read)
  below?: HardwareImage[];
  // the text and the pictures under it over the page's whole width
  wide?: boolean;
  cards?: { title: string; text: string; image?: HardwareImage }[];
}

export interface HardwareText {
  title: string;
  description: string;
  lead: string;
  hero?: HardwareImage[];
  // what it is - in general
  what: { title: string; paragraphs: string[] };
  // the main boards' / chips' figures side by side
  specs?: { title: string; columns: string[]; rows: { label: string; values: string[] }[]; note?: string };
  // how the node is made - the stages' wide picture (chip, board, case, at its place)
  stages?: { title: string; text: string; image: HardwareImage };
  sections?: HardwareSection[];
  datasheets?: { title: string; links: { label: string; href: string }[] };
  // its job in Nexus Edge
  role: { title: string; points: string[] };
  // the library's packages that run on it (their slugs - /library/<slug>/), and those not in the public library
  examples: { title: string; items: { name: string; text: string; slug?: string }[] };
  // a section of its own (the Raspberry Pi page's "or an industrial server" - #server)
  extra?: { id: string; title: string; paragraphs: string[] };
}

export interface HardwareContent {
  eyebrow: string;
  others: string;
  library: string;
  pages: Record<HardwarePage, HardwareText>;
}
