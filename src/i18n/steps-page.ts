// The content of a themed page of numbered steps (components/StepsPage.astro).
interface Card {
  title: string;
  text: string;
}
export interface PageStep<Id extends string = string> {
  // the anchor, the picture's name and its link - by the id, the same in every language
  id: Id;
  title: string;
  text: string[];
  points: string[];
  alt: string;
  more: string;
}
export interface StepsPageContent<Id extends string = string> {
  seoTitle: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; facts: string[]; docs: string; demo: string; alt: string };
  // the link's text on the other pages
  more: string;
  principles: { title: string; lead: string; cards: Card[]; note: string };
  layers: { eyebrow: string; title: string; lead: string; items: PageStep<Id>[] };
  also?: { title: string; lead: string; cards: Card[] };
  example: { eyebrow: string; title: string; lead: string; head: [string, string, string]; rows: [string, string, string][]; note: string };
  // a second table with a link - what else the records answer
  check?: { eyebrow: string; title: string; lead: string; head: string[]; rows: string[][]; note: string; more: string; to: string };
  start: { title: string; lead: string; steps: Card[] };
  honest: { eyebrow: string; title: string; cards: Card[] };
  sources: string;
}
