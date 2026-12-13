// The "Why Nexus Edge" page's texts by locale (English - the source).
import type { Locale } from "../config";
import type { WhyContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { es } from "./es";
import { de } from "./de";

const BY_LOCALE: Record<Locale, WhyContent> = { en, uk, es, de };

export const why = (locale: Locale): WhyContent => BY_LOCALE[locale] ?? en;
export type { WhyContent } from "./types";
