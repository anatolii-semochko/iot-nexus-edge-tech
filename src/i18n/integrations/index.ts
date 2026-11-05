// The "Integrations and AI" page's texts by locale (English - the source).
import type { Locale } from "../config";
import type { IntegrationsContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { es } from "./es";
import { de } from "./de";

const BY_LOCALE: Record<Locale, IntegrationsContent> = { en, uk, es, de };

export const integrations = (locale: Locale): IntegrationsContent => BY_LOCALE[locale] ?? en;
export type { IntegrationsContent } from "./types";
