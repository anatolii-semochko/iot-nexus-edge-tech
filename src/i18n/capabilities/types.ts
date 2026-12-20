// The "Capabilities" page (/capabilities/) - what Nexus Edge can do, each claim marked: live, possible
// (the architecture allows it, not built yet) or planned. English is the source.
export type CapStatus = "live" | "possible" | "planned";

export interface CapItem {
  status: CapStatus;
  text: string;
  // the page that tells more (without the locale) - the whole claim is its link
  to?: string;
}

export interface CapSection {
  eyebrow: string;
  title: string;
  lead: string;
  items: CapItem[];
}

export interface CapabilitiesContent {
  title: string;
  description: string;
  eyebrow: string;
  slogan: string;
  lead: string;
  status: Record<CapStatus, string>;
  universal: CapSection & { alt: string };
  scale: {
    alt: string;
    eyebrow: string;
    title: string;
    lead: string;
    small: { tag: string; title: string; points: string[] };
    big: { tag: string; title: string; points: string[] };
  };
  reliability: CapSection & { alt: string };
  extend: CapSection & { repo: string; library: string };
  simple: {
    eyebrow: string;
    title: string;
    lead: string;
    // to - a page of the site
    cards: { title: string; text: string; to: string; more: string }[];
  };
  cta: { title: string; lead: string; demo: string; platform: string };
}
