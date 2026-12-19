// The Architectures section's texts by locale (English - the source).
import type { Locale } from "../config";
import type { ArchitecturesContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { es } from "./es";
import { de } from "./de";

const BY_LOCALE: Record<Locale, ArchitecturesContent> = { en, uk, es, de };

export const architectures = (locale: Locale): ArchitecturesContent => BY_LOCALE[locale] ?? en;
export type { ArchitecturesContent } from "./types";
