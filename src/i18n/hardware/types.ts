// The hardware pages (/hardware/stm32/, /hardware/esp32/, /hardware/raspberry-pi/; 2026-11-07): what each
// piece of hardware is and what it does in Nexus Edge; the photos - the user's, later (views/Hardware.astro
// shows a photo once a page has one). English is the source.

export type HardwarePage = "stm32" | "esp32" | "raspberry-pi";

export interface HardwareText {
  title: string;
  description: string;
  lead: string;
  // what it is - in general
  what: { title: string; paragraphs: string[] };
  // its job in Nexus Edge
  role: { title: string; points: string[] };
  // the library's packages that run on it (their slugs - /library/<slug>/), and those not in the public library
  examples: { title: string; items: { name: string; text: string; slug?: string }[] };
  // a section of its own (the Raspberry Pi page's "or a server" - #server)
  extra?: { id: string; title: string; paragraphs: string[] };
}

export interface HardwareContent {
  eyebrow: string;
  others: string;
  library: string;
  pages: Record<HardwarePage, HardwareText>;
}
