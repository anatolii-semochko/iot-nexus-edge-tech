// The Buses and protocols section's texts by locale (English - the source).
import type { Locale } from "../config";
import type { ProtocolsContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { es } from "./es";
import { de } from "./de";

const BY_LOCALE: Record<Locale, ProtocolsContent> = { en, uk, es, de };

export const protocols = (locale: Locale): ProtocolsContent => BY_LOCALE[locale] ?? en;
export type { ProtocolsContent } from "./types";
