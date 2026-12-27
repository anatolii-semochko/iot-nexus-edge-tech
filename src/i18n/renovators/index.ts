// The equipment renovators' page (/your-equipment/for-renovators/, 2026-12-27, the user): the presentation as a page
// for the companies that restore used machines and sell them - one machine's way first, the rest as cards. Written in
// Ukrainian first; the other languages are texts of their own. The links' targets, by position - lib/deckLinks.ts.
import type { Locale } from "../config";
import type { MakersContent } from "../aquarium/makers";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { uk } from "./uk";

interface Card {
  title: string;
  text: string;
  more?: string;
}
export interface RenovatorsContent {
  seoTitle: string;
  description: string;
  // the link to this page on /your-equipment/
  entry: Card;
  hero: { eyebrow: string; title: string; lead: string; facts: string[]; demo: string; contact: string; alt: string };
  gain: { title: string; lead: string; cards: Card[] };
  machine: {
    eyebrow: string; title: string; lead: string; alt: string; head: { part: string; price: string };
    // `n` - the number on the picture
    parts: { n: number; title: string; text: string; price: string }[];
    total: { title: string; price: string }; compare: string; note: string; before: string; after: string;
    rows: { what: string; before: string; after: string }[];
  };
  levels: { eyebrow: string; title: string; lead: string; cards: Card[] };
  machines: { title: string; lead: string; cards: Card[]; note: string };
  architecture: MakersContent["architecture"];
  ai: { eyebrow: string; title: string; lead: string; cards: Card[]; accessTitle: string; access: Card[]; note: string };
  work: { eyebrow: string; title: string; lead: string; steps: Card[]; who: string; you: { title: string; items: string[] }; us: { title: string; items: string[] } };
  safety: { eyebrow: string; title: string; points: Card[]; note: string };
  status: { title: string; cards: Card[] };
  next: { title: string; text: string; contact: string; demo: string; code: string };
  sources: string;
}

const PAGES: Record<Locale, RenovatorsContent> = { en, uk, de, es };
export const renovators = (locale: Locale): RenovatorsContent => PAGES[locale];
