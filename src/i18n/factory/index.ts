import type { Locale } from "../config";
import type { CalcLabels } from "./types";
import { calc as uk } from "./uk";
import { calc as en } from "./en";

// de / es - after the uk / en texts are settled (they fall back to English till then)
const CALC: Partial<Record<Locale, CalcLabels>> = { uk, en };
export const calcLabels = (locale: Locale): CalcLabels => CALC[locale] ?? en;

import type { FactoryContent } from "./types";
import { pages as pagesUk } from "./pages-uk";
import { pages as pagesEn } from "./pages-en";

// the section's pages - uk / en first; de / es fall back to English till they are written
const PAGES: Partial<Record<Locale, FactoryContent>> = { uk: pagesUk, en: pagesEn };
export const factoryPages = (locale: Locale): FactoryContent => PAGES[locale] ?? pagesEn;
export { FACTORY_SOURCES } from "./sources";
