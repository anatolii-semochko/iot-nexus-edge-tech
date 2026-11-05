// The "A system for your equipment" page's texts by locale (English - the source).
import type { Locale } from "../config";
import type { EquipmentContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { es } from "./es";
import { de } from "./de";

const BY_LOCALE: Record<Locale, EquipmentContent> = { en, uk, es, de };

export const equipment = (locale: Locale): EquipmentContent => BY_LOCALE[locale] ?? en;
export type { EquipmentContent } from "./types";
