import type { Locale } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import type { RaspberryText } from "./types";
import { uk } from "./uk";

const TEXTS: Record<Locale, RaspberryText> = { en, uk, de, es };
export const raspberry = (locale: Locale) => TEXTS[locale];

/** What the page's figures draw on - the same in every language. */
export const RPI_SOURCES = [
  { label: "Raspberry Pi 4 Model B - specifications (in production until at least January 2034)", href: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/specifications/" },
  { label: "Raspberry Pi Holdings - investor relations (industrial and embedded share of sales, 2025)", href: "https://investors.raspberrypi.com/" },
];
