import type { Locale } from "../config";
import type { IndustriesContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { de } from "./de";
import { es } from "./es";

const BY_LOCALE: Record<Locale, IndustriesContent> = { en, uk, de, es };

export const industries = (locale: Locale): IndustriesContent => BY_LOCALE[locale] ?? en;
export { IND_SOURCES } from "./sources";
export type { IndustriesContent } from "./types";
