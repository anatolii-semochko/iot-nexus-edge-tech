import type { Locale } from "../config";
import type { CalcLabels } from "./types";
import { calc as uk } from "./uk";
import { calc as en } from "./en";

// de / es - after the uk / en texts are settled (they fall back to English till then)
const CALC: Partial<Record<Locale, CalcLabels>> = { uk, en };
export const calcLabels = (locale: Locale): CalcLabels => CALC[locale] ?? en;
