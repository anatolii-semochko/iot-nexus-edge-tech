// The hardware pages' texts by locale (English - the source).
import type { Locale } from "../config";
import type { HardwareContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { es } from "./es";
import { de } from "./de";

const BY_LOCALE: Record<Locale, HardwareContent> = { en, uk, es, de };

export const hardware = (locale: Locale): HardwareContent => BY_LOCALE[locale] ?? en;
export const HARDWARE_PAGES = ["stm32", "esp32", "raspberry-pi"] as const;
export type { HardwareContent, HardwarePage } from "./types";
