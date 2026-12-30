import type { Locale } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import type { EngineersContent } from "./types";
import { uk } from "./uk";

const CONTENT: Record<Locale, EngineersContent> = { en, uk, de, es };
export const engineers = (locale: Locale): EngineersContent => CONTENT[locale];
