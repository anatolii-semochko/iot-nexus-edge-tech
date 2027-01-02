// The Factory section's texts (/solutions/factory/) - the calculator's labels for now; the page's texts come
// after the user's review of the draft (content-drafts/factory.uk.md).
import type { FactoryInputs, PresetKey } from "../../data/factory-economics";

export interface CalcLabels {
  title: string;
  lead: string;
  presets: Record<PresetKey, string>;
  groups: { volumes: string; money: string; operations: string; capex: string; interruptions: string };
  fields: Record<keyof FactoryInputs, string>;
  // the operations' names (OPERATIONS[].key) and the investment items' (CAPEX[].key)
  ops: Record<string, string>;
  capex: Record<string, string>;
  cols: {
    operation: string;
    timesMonth: string;
    manualMin: string;
    leftMin: string;
    savedH: string;
    item: string;
    units: string;
    eur: string;
    hours: string;
    total: string;
  };
  results: {
    savedH: string;
    share: string;
    people: string;
    savedEur: string;
    capex: string;
    payback: string;
    months: string;
    never: string;
  };
  kept: string;
  reset: string;
}

// The Factory section's pages (/solutions/factory/, its automation and economics pages; 2026-11-19): the texts by
// locale. `{name}` in an economics text - a figure the page puts in from src/data/factory-economics.ts (the same
// numbers the calculator shows).

export interface FCard {
  title: string;
  text: string;
}

export interface FSource {
  title: string;
  url: string;
}

// a zone on the automation page: what a person did, what Rasbora does, with what, what stays with people
export interface FZone {
  key: "line" | "chem" | "machining" | "ovenQc" | "utilities" | "shop";
  title: string;
  before: string[];
  now: string[];
  how: string[];
  // where the person and the automation meet: what the person does, how the automation knows (2026-12-01)
  handover: string[];
  people: string[];
}

export interface FQa {
  q: string;
  a: string;
}

// a section of the economics page: the text with its points and the picture beside them
export interface EcoSection {
  title: string;
  text: string[];
  points: string[];
  alt: string;
}

export interface FactoryContent {
  overview: {
    title: string;
    description: string;
    eyebrow: string;
    lead: string;
    toc: { route: string; live: string; pages: string };
    route: { eyebrow: string; title: string; lead: string; zones: FCard[]; batch: string; picAlt: string };
    live: { eyebrow: string; title: string; text: string[]; demo: string };
    pages: { eyebrow: string; title: string; automation: FCard; economics: FCard };
  };
  automation: {
    title: string;
    description: string;
    lead: string;
    labels: { before: string; now: string; how: string; handover: string; people: string };
    toc: { approach: string; together: string; zones: string; rollout: string; faq: string };
    // how to approach it, the person and the automation as one line, how it is rolled out, the FAQ (2026-12-01)
    approach: { title: string; lead: string; steps: FCard[] };
    together: { title: string; lead: string; rules: FCard[]; named: string; result: string };
    zonesTitle: string;
    rollout: { title: string; lead: string; steps: FCard[]; risksTitle: string; risks: string[] };
    faq: { title: string; items: FQa[] };
    zones: FZone[];
  };
  economics: {
    title: string;
    description: string;
    lead: string;
    heroAlt: string;
    go: string; // to the calculator
    what: string; // to the automation page
    figures: Record<"freed" | "people" | "capex" | "payback", string>; // the four numbers under the title
    // where the time really goes (the interruptions), how far people walk (2026-12-01)
    time: EcoSection;
    walking: EcoSection;
    method: EcoSection;
    result: { title: string; total: string; peopleRow: string; totalRow: string };
    people: EcoSection;
    capex: EcoSection;
    payback: { title: string; useful: string; formula: string; why: string; chart: { alt: string; capex: string; line: string; months: string; unit: string } };
    // before buying - the bottleneck; beyond the hours (2026-12-01)
    bottleneck: EcoSection;
    beyond: { title: string; text: string[]; points: FCard[]; alt: string };
    profiles: {
      title: string;
      cols: { profile: string; what: string; freed: string; share: string; people: string; eur: string; capex: string; payback: string };
      what: Record<"small" | "medium" | "large", string>;
      alt: string;
    };
    calculator: { title: string; lead: string };
  };
  common: { back: string; sources: string; demo: string; months: string };
}
