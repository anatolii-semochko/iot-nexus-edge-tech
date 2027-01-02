// The control unit article (/hardware/control-unit/, 2026-12-01): an industrial-grade controller on a
// budget - a Raspberry Pi, a 24 V supply with a battery, the Raspberry Control Board with its control node
// (the watchdog, the climate, the power, the fan). From the user's notes
// (ne-development/ndp/Плата ноди контролю Raspberry.txt). The view - views/ControlUnit.astro; the pictures
// - src/assets/control-unit/<key>.webp, the pulse video - public/media/control-unit/. English is the source.

/** A picture: its file's key in src/assets/control-unit/, what it shows. */
export interface CuImage {
  key: string;
  alt: string;
  caption?: string;
}

export interface CuCard {
  title: string;
  text: string;
}

/** A price line: what, how many, the price in euros (a number or a range as text). */
export interface CuPrice {
  item: string;
  price: string;
}

export interface ControlUnitText {
  eyebrow: string;
  title: string;
  description: string;
  lead: string;
  heroImage: CuImage;
  // what sets a professional system apart
  traits: { title: string; intro: string; cards: CuCard[] };
  // what one stopped night costs; what the expensive systems lack
  cost: { title: string; paragraphs: string[]; examples: string[]; gap: string };
  // the four steps
  recipe: { title: string; steps: (CuCard & { chips?: string[] })[] };
  // why a Raspberry Pi
  pi: { title: string; paragraphs: string[]; facts: CuCard[] };
  // the uninterruptible 24 V supply
  power: { title: string; paragraphs: string[]; points: string[]; images: CuImage[]; prices: CuPrice[]; note: string };
  // cross supervision
  watchdog: {
    title: string;
    questions: CuCard[];
    answerTitle: string;
    answer: string[];
    sides: { title: string; points: string[] }[];
    // the two arrows between the sides: the pulse to the node, the heartbeat back
    arrows: [string, string];
    chainTitle: string;
    chain: string[];
    escalationTitle: string;
    escalation: { when: string; what: string }[];
  };
  // what the board gives
  board: {
    title: string;
    intro: string;
    features: CuCard[];
    // the resource monitor's screenshot (the guide's frame resource-monitor-node)
    screen: { title: string; text: string; alt: string; caption: string };
    images: CuImage[];
    pricesTitle: string;
    prices: CuPrice[];
    pricesTotal: CuPrice;
    pricesNote: string;
  };
  // the same on a perfboard
  prototype: { title: string; paragraphs: string[]; images: CuImage[]; video: { caption: string; alt: string } };
  // the whole unit's price
  total: { title: string; rows: CuPrice[]; sum: CuPrice; paragraphs: string[] };
  // the board's documentation and design files in the Library (the page's anchors, the files themselves)
  files: { title: string; intro: string; links: { label: string; text: string; href: string }[] };
  // further reading
  more: { title: string; links: { label: string; text: string; href: string }[] };
  sourcesTitle: string;
  // the hardware pages' "Other hardware" card
  card: { title: string; text: string };
}
