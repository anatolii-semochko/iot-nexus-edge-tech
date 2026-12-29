// The heating's planning page and its calculator (/heating-planning/, 2026-12-29, the user). Written in Ukrainian first; the
// other languages are texts of their own. The figures - src/data/heating-sizing.ts over public/data/energy-year.json; a
// change there may change what the cards say (the office: the four ways, the water's temperature, the weak heat pumps).
import type { Locale } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import type { HeatingContent } from "./types";
import { uk } from "./uk";

const PAGES: Record<Locale, HeatingContent> = { en, uk, de, es };
export const heating = (locale: Locale): HeatingContent => PAGES[locale];
