// The "Capabilities" page's texts by locale (English - the source).
import type { Locale } from "../config";
import type { CapabilitiesContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { es } from "./es";
import { de } from "./de";

const BY_LOCALE: Record<Locale, CapabilitiesContent> = { en, uk, es, de };

export const capabilities = (locale: Locale): CapabilitiesContent => BY_LOCALE[locale] ?? en;
export type { CapabilitiesContent, CapStatus } from "./types";
