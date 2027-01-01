import type { Locale } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import type { SolutionsContent } from "./types";
import { uk } from "./uk";

const BY_LOCALE: Record<Locale, SolutionsContent> = { en, uk, de, es };

export const solutions = (locale: Locale): SolutionsContent => BY_LOCALE[locale];
