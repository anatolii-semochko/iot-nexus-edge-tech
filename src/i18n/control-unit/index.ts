// The control unit article's texts by locale (English - the source).
import type { Locale } from "../config";
import type { ControlUnitText } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { de } from "./de";
import { es } from "./es";

const BY_LOCALE: Record<Locale, ControlUnitText> = { en, uk, de, es };

export const controlUnit = (locale: Locale): ControlUnitText => BY_LOCALE[locale] ?? en;
export const CONTROL_UNIT_PATH = "/hardware/control-unit/";
export { CU_SOURCES } from "./sources";
export type { ControlUnitText } from "./types";
