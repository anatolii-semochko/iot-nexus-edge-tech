import type { Locale } from "../config";
import type { PlatformContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { de } from "./de";
import { es } from "./es";

const BY_LOCALE: Record<Locale, PlatformContent> = { en, uk, de, es };

export const platformPage = (locale: Locale): PlatformContent => BY_LOCALE[locale] ?? en;
export { PF_SOURCES } from "./sources";
export type { PlatformContent } from "./types";
