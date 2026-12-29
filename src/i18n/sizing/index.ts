// The energy system's sizing page and its calculator (/energy-sizing/, 2026-12-29, the user). Written in Ukrainian first; the
// other languages are texts of their own. The figures - src/data/energy-sizing.ts over public/data/energy-year.json; a change
// there may change what the cards say (the demo's site: the batteries' best size, the turbines that don't pay).
import type { Locale } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import type { SizingContent } from "./types";
import { uk } from "./uk";

const PAGES: Record<Locale, SizingContent> = { en, uk, de, es };
export const sizing = (locale: Locale): SizingContent => PAGES[locale];
