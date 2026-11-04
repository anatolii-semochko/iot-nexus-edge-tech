// The slow-processes page's texts by locale. es / de - the English until translated (English is the
// source, the user 2026-11-01).
import type { Locale } from "../config";
import type { SlowContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";

const BY_LOCALE: Partial<Record<Locale, SlowContent>> = { en, uk };

export const slow = (locale: Locale): SlowContent => BY_LOCALE[locale] ?? en;
export type { SlowContent } from "./types";
