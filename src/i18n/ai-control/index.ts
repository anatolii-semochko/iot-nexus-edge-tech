// How the AI's access is limited (/ai-control/, 2026-12-28, the user): the principles, the layers a request passes,
// one request's way, what it doesn't guarantee. Written in Ukrainian first; the other languages are texts of their
// own. The facts - nexus-edge AGENTS.md "AI Assistant" (Proposals), section 6; the numbers - the aquarium's config
// rules (controlConfig.ts, co2Config.ts, dosingConfig.ts).
import type { Locale } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { uk } from "./uk";

interface Card {
  title: string;
  text: string;
}
export interface AiLayer {
  // the anchor, the picture's name and its links - by the id, the same in every language
  id: "sees" | "levels" | "person" | "range" | "manual" | "valve" | "log";
  title: string;
  text: string[];
  points: string[];
  alt: string;
  more: string;
}
export interface AiControlContent {
  seoTitle: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; facts: string[]; docs: string; demo: string; alt: string };
  // the link's text on the other pages
  more: string;
  principles: { title: string; lead: string; cards: Card[]; note: string };
  layers: { eyebrow: string; title: string; lead: string; items: AiLayer[] };
  example: { eyebrow: string; title: string; lead: string; head: [string, string, string]; rows: [string, string, string][]; note: string };
  start: { title: string; lead: string; steps: Card[] };
  honest: { eyebrow: string; title: string; cards: Card[] };
  sources: string;
}

const PAGES: Record<Locale, AiControlContent> = { en, uk, de, es };
export const aiControl = (locale: Locale): AiControlContent => PAGES[locale];
