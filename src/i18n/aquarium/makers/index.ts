// The equipment makers' page (/solutions/aquarium/for-makers/, 2026-12-27, the user): the presentation as a page -
// the solutions first, each one's detail under its own anchor, the build's scheme, the honest status, the contact.
// Written in Ukrainian first; the other languages are texts of their own, not calques. The links' targets, by
// position - lib/deckLinks.ts, the same for the page and the PDF.
import type { Locale } from "../../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { uk } from "./uk";

interface Card {
  title: string;
  text: string;
  // the link's words
  more?: string;
}
export interface MakersContent {
  hero: { title: string; lead: string; facts: string[]; demo: string; contact: string; photoAlt: string; sceneAlt: string; sceneCaption: string };
  solutions: { title: string; lead: string; cards: Card[]; ai: Card };
  device: { eyebrow: string; title: string; lead: string; cards: Card[]; note: string };
  control: { eyebrow: string; title: string; lead: string; caption: string; tanks: string[]; cards: Card[] };
  // the scheme of what the system can carry (components/ArchitectureScheme.astro) - the texts by its keys
  architecture: {
    eyebrow: string; title: string; lead: string; hub: Card; later: string;
    floors: Record<string, string>; items: Record<string, Card>; nodes: Record<string, string>; devices: Record<string, string>;
    points: Card[]; note: string; more: string;
  };
  line: { eyebrow: string; title: string; lead: string; hub: Card; base: Card; light: Card; options: Card[]; extra: Card[] };
  // the compatibility mark (2026-12-31, the user)
  ai: {
    eyebrow: string; title: string; lead: string;
    // the AI that grows the tank - its cycle; `badge` - in development
    grow: { badge: string; title: string; text: string; systems: string[]; steps: Card[]; more: string; camera: string };
    levelsTitle: string; levelsLead: string; levels: Card[]; accessTitle: string; access: Card[]; note: string;
  };
  build: { title: string; lead: string; groups: { title: string; parts: string; text: string }[]; more: string[] };
  status: { title: string; cards: Card[] };
  next: { title: string; text: string; contact: string; demo: string; code: string };
}

const PAGES: Record<Locale, MakersContent> = { en, uk, de, es };
export const makersPage = (locale: Locale): MakersContent => PAGES[locale];
