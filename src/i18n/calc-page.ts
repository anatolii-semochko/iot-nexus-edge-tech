// The texts of a page round a calculator (components/CalcPage.astro).
export interface Card { title: string; text: string }
export interface CalcPageContent {
  seoTitle: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; facts: string[]; go: string; learn: string; alt: string };
  // what the system is made of and how each part's size works on the money - before the calculator
  intro: { eyebrow: string; title: string; text: string[]; cards: Card[]; halves: { alt: string; title: string; cards: Card[]; note: string } };
  calcSection: { title: string; lead: string; note: string };
  read: { title: string; lead: string; cards: Card[] };
  decides: { eyebrow: string; title: string; lead: string; cards: (Card & { alt: string })[] };
  own: { title: string; lead: string; steps: Card[] };
  honest: { eyebrow: string; title: string; cards: Card[] };
  sources: string;
}
