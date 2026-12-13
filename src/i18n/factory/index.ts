import type { Locale } from "../config";
import type { CalcLabels } from "./types";
import { calc as uk } from "./uk";
import { calc as en } from "./en";
import { calc as de } from "./de";
import { calc as es } from "./es";

// every site language (de / es since 2026-11-20)
const CALC: Partial<Record<Locale, CalcLabels>> = { uk, en, de, es };
export const calcLabels = (locale: Locale): CalcLabels => CALC[locale] ?? en;

import type { FactoryContent } from "./types";
import { pages as pagesUk } from "./pages-uk";
import { pages as pagesEn } from "./pages-en";
import { pages as pagesDe } from "./pages-de";
import { pages as pagesEs } from "./pages-es";

// the section's pages in every site language (de / es since 2026-11-20)
const PAGES: Partial<Record<Locale, FactoryContent>> = { uk: pagesUk, en: pagesEn, de: pagesDe, es: pagesEs };
export const factoryPages = (locale: Locale): FactoryContent => PAGES[locale] ?? pagesEn;
export { FACTORY_SOURCES } from "./sources";
