// The slow-processes page's texts by locale (English is the source, the user 2026-11-01;
// de / es - 2026-12-02).
import type { Locale } from "../config";
import type { SlowContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { de } from "./de";
import { es } from "./es";

const BY_LOCALE: Partial<Record<Locale, SlowContent>> = { en, uk, de, es };

export const slow = (locale: Locale): SlowContent => BY_LOCALE[locale] ?? en;
export type { SlowContent } from "./types";
