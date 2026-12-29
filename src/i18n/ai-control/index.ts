// How the AI's access is limited (/ai-control/, 2026-12-28, the user): the principles, the layers a request passes,
// one request's way, what it doesn't guarantee. Written in Ukrainian first; the other languages are texts of their
// own. The facts - nexus-edge AGENTS.md "AI Assistant" (Proposals), section 6; the numbers - the aquarium's config
// rules (controlConfig.ts, co2Config.ts, dosingConfig.ts).
import type { Locale } from "../config";
import type { StepsPageContent } from "../steps-page";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { uk } from "./uk";

export type AiLayerId = "sees" | "levels" | "person" | "range" | "manual" | "valve" | "log";
export type AiControlContent = StepsPageContent<AiLayerId>;

const PAGES: Record<Locale, AiControlContent> = { en, uk, de, es };
export const aiControl = (locale: Locale): AiControlContent => PAGES[locale];
