// The Factory section's texts (/solutions/factory/) - the calculator's labels for now; the page's texts come
// after the user's review of the draft (content-drafts/factory.uk.md).
import type { FactoryInputs, PresetKey } from "../../data/factory-economics";

export interface CalcLabels {
  title: string;
  lead: string;
  presets: Record<PresetKey, string>;
  groups: { volumes: string; money: string; operations: string; capex: string };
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

// a zone on the automation page: what a person did, what Nexus Edge does, with what, what stays with people
export interface FZone {
  key: "line" | "chem" | "machining" | "ovenQc" | "utilities" | "shop";
  title: string;
  before: string[];
  now: string[];
  how: string[];
  people: string[];
}

export interface FactoryContent {
  overview: {
    title: string;
    description: string;
    eyebrow: string;
    lead: string;
    toc: { route: string; live: string; pages: string; people: string };
    route: { eyebrow: string; title: string; lead: string; zones: FCard[]; batch: string; picAlt: string };
    live: { eyebrow: string; title: string; text: string[]; demo: string };
    pages: { eyebrow: string; title: string; automation: FCard; economics: FCard };
    people: { eyebrow: string; title: string; lead: string; points: string[] };
  };
  automation: {
    title: string;
    description: string;
    lead: string;
    labels: { before: string; now: string; how: string; people: string };
    zones: FZone[];
  };
  economics: {
    title: string;
    description: string;
    lead: string;
    method: { title: string; text: string[] };
    result: { title: string; total: string; notCut: string; careful: string; peopleRow: string; totalRow: string };
    capex: { title: string; lead: string; note: string };
    payback: { title: string; useful: string; formula: string; why: string };
    profiles: {
      title: string;
      cols: { profile: string; what: string; freed: string; share: string; people: string; eur: string; capex: string; payback: string };
      what: Record<"small" | "medium" | "large", string>;
    };
    calculator: { title: string; lead: string };
  };
  common: { back: string; sources: string; demo: string; months: string };
}
