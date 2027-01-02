// The processes (/processes/, 2026-12-29, the user): what a process is, its second, the kinds, the tasks, what the platform
// gives each one, the Library's, one's own, the limits. Written in Ukrainian first. The facts - Rasbora AGENTS.md sections 10,
// 31, 52, 72, "Process config schemas", "Config section stamps", apps/orchestrator/src/server.ts, turns.ts.
import type { Locale } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { uk } from "./uk";

interface Card {
  title: string;
  text: string;
}
interface Head {
  eyebrow: string;
  title: string;
  lead: string;
}
export type TaskKey = "hold" | "plan" | "forecast" | "sequence" | "account" | "guard" | "outside" | "look";
export type LibGroup = "energy" | "heating" | "shop" | "outside" | "other";

export interface ProcessesContent {
  seoTitle: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; facts: string[]; demo: string; docs: string; alt: string };
  tick: Head & {
    steps: Card[];
    figure: { alt: string; start: string; budget: string; end: string; next: string; long: string; background: string; names: [string, string, string, string] };
    note: string;
  };
  // the pace: shorter, a second, longer; the measured table (data/fast-control.ts)
  tempo: Head & { alt: string; items: (Card & { needs: string })[]; needs: string; measured: string; cols: [string, string, string, string]; measuredPi: string; colPi: string; pi: string; note: string; more: string; sec: string };
  types: Head & { items: (Card & { example: string })[]; example: string };
  tasks: Head & { items: Record<TaskKey, Card> };
  gives: Head & { items: Card[] };
  library: Head & { groups: Record<LibGroup, string>; more: string; aquarium: Card & { more: string } };
  own: Head & { steps: Card[]; alt: string; code: string; note: string; more: string };
  limits: Head & { items: Card[] };
  read: string;
  readLinks: { docs: string; own: string; code: string; path: string };
}

const BY_LOCALE: Record<Locale, ProcessesContent> = { en, uk, de, es };
export const processes = (locale: Locale): ProcessesContent => BY_LOCALE[locale] ?? en;
