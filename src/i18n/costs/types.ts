// The page for the owners of buildings (/solutions/energy-costs/; the user 2026-11-03, rewritten 2026-12-30: an offer in
// the style of the other companies' pages instead of a story): what the owner gets, the proof from the demo's Ledger,
// where to start, what is controlled, the factors, the strategies, one process with the AI, the way to a start.
// Uk is the source; the others are written as originals.

export interface CostsCard {
  title: string;
  text: string;
}

// a picture of the page (src/assets/pictures/costs/<name>.png - the library's tech/energy-costs)
export type CostsPicture = "after" | "controls" | "week" | "hub";

export interface CostsSection {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  text?: string;
  picture?: CostsPicture;
  // two columns of cards (what can't / can be controlled)
  columns?: { title: string; tone: "fixed" | "ours"; items: CostsCard[] }[];
  cards?: CostsCard[];
  // a situation and what the system does then
  rules?: { when: string; does: string }[];
  // a smaller block under the strategies: how batteries of different age share the work (`anchor` - the guide's heading)
  batteries?: { title: string; lead: string; rules: { when: string; does: string }[]; text: string; link: string; anchor: string };
  // a short highlighted line
  quote?: string;
}

export interface CostsContent {
  title: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; facts: string[]; demo: string; contact: string };
  gain: { title: string; lead: string; cards: CostsCard[] };
  // where the owner stands today - four cards, their links in the view (START_LINKS)
  start: { eyebrow: string; title: string; lead: string; cards: CostsCard[] };
  sections: CostsSection[];
  proof: {
    eyebrow: string;
    title: string;
    lead: string;
    // the bridge's steps (the demo's Ledger, a month - 2026-09): label, hint
    steps: { without: string; heatPumps: string; storage: string; own: string; sales: string; paid: string };
    hints: { without: string; heatPumps: string; storage: string; own: string; sales: string; paid: string };
    saved: string;
    note: string;
    shotAlt: string;
  };
  work: { eyebrow: string; title: string; lead: string; steps: CostsCard[] };
  cta: { title: string; lead: string; contact: string; energy: string; ledger: string; docs: string };
}
