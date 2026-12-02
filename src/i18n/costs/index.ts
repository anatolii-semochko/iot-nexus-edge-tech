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
// nexus-edge energy-ledger `bridge()`); refreshed from the demo when it has run long enough on its host
export const PROOF_MONTH = { without: 22636, heatPumps: -1624, storage: -91, own: -9036, sales: -276, paid: 11609 };
export type { CostsContent } from "./types";
