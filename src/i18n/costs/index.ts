// The energy-costs page's texts by locale (English is the source, the user 2026-11-01;
// de / es - 2026-12-02).
import type { Locale } from "../config";
import type { CostsContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { de } from "./de";
import { es } from "./es";

const BY_LOCALE: Partial<Record<Locale, CostsContent>> = { en, uk, de, es };

export const costs = (locale: Locale): CostsContent => BY_LOCALE[locale] ?? en;

// the bridge of a month in the demo's Energy Ledger (2026-09, EUR - the ledger_days' fields through
// nexus-edge energy-ledger `bridge()`); refreshed 2026-12-29 from the public demo: the site there had
// grown, the old 22 636 -> 11 609 no longer matched what a visitor sees; the same figures - ui.ts home.energy, i18n/why
export const PROOF_MONTH = { without: 42649, heatPumps: -2704, storage: -255, own: -17203, sales: -1716, paid: 20771 };
export type { CostsContent } from "./types";
