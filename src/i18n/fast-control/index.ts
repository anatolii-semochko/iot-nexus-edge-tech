import type { Locale } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import type { FastContent } from "./types";
import { uk } from "./uk";

const BY_LOCALE: Record<Locale, FastContent> = { en, uk, de, es };
export const fastControl = (locale: Locale): FastContent => BY_LOCALE[locale] ?? en;
export type { FastContent } from "./types";
