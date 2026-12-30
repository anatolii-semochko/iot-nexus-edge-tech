import type { Locale } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import type { DataFlowContent } from "./types";
import { uk } from "./uk";

const CONTENT: Record<Locale, DataFlowContent> = { en, uk, de, es };
export const dataFlow = (locale: Locale): DataFlowContent => CONTENT[locale];
