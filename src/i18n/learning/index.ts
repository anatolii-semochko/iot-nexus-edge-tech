// How the system learns from its own data (/learning-from-data/, 2026-12-29, the user): the principles, the loop's seven
// steps, the same idea outside the energy, three real days of the demo, how to start, the limits. Written in Ukrainian
// first; the other languages are texts of their own. The facts - nexus-edge devices/processes/energy-ledger (learning.ts,
// review.ts, similar.ts, notes.ts), the aquarium's maintenance.ts and co2.ts; the three days - the demo's ledger_days.
import type { Locale } from "../config";
import type { StepsPageContent } from "../steps-page";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { uk } from "./uk";

export type LearningStepId = "record" | "forecast" | "review" | "notes" | "similar" | "plan" | "reads";
export type LearningContent = StepsPageContent<LearningStepId>;

const PAGES: Record<Locale, LearningContent> = { en, uk, de, es };
export const learning = (locale: Locale): LearningContent => PAGES[locale];
