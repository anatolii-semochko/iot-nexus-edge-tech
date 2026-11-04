// The energy-costs page (/solutions/energy-costs/, the user 2026-11-03 - content-notices "Page Оптимізація
// Витрат"): the owner's story in pictures, then how the costs are cut - what can and can't be controlled,
// the factors, the strategies, one process with the AI, the proof from the demo's Ledger. English is the
// source; uk derived; es / de - the English until translated.

export interface CostsCard {
  title: string;
  text: string;
}

// a picture of the page (src/assets/pictures/costs/<name>.png - the library's tech/energy-costs)
export type CostsPicture = "before" | "after" | "doubt" | "controls" | "week" | "hub";

export interface CostsStory {
  picture: CostsPicture;
  // the picture's side on a wide screen
  side: "left" | "right";
  // small - a portrait beside the text, not a scene
  small?: boolean;
  caption: string;
  title: string;
  text: string[];
}

export interface CostsSection {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  text?: string[];
  picture?: CostsPicture;
  // two columns of cards (what can't / can be controlled)
  columns?: { title: string; tone: "fixed" | "ours"; items: CostsCard[] }[];
  cards?: CostsCard[];
  points?: string[];
  // a short highlighted line (a slogan)
  quote?: string;
  // a tip beside the text
  tip?: CostsCard;
}

export interface CostsContent {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  toc: { story: string; control: string; factors: string; strategies: string; platform: string; proof: string };
  story: CostsStory[];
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
  cta: { title: string; lead: string; energy: string; ledger: string; docs: string };
}
