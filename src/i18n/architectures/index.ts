// The Architectures section's texts by locale (English - the source).
import type { Locale } from "../config";
import type { ArchBase, ArchitecturesContent } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { es } from "./es";
import { de } from "./de";
import { reliability } from "./reliability";
import { EXTRA_SOURCES, standaloneExtra } from "./standalone-extra";

const BY_LOCALE: Record<Locale, ArchBase> = { en, uk, es, de };

// the standalone page's added blocks (standalone-extra.ts) at their places among its sections
function withExtra(c: ArchBase, locale: Locale): ArchitecturesContent {
  const x = standaloneExtra(locale);
  const [inside, internet, ...rest] = c.standalone.sections;
  const sections = [inside!, x.sites, { ...internet!, picture: "offline" as const, alt: x.offlineAlt }, x.ai, ...rest, x.hardware];
  return { ...c, reliability: reliability(locale).page, standalone: { ...c.standalone, sections, sources: [...c.standalone.sources, ...EXTRA_SOURCES] } };
}

export const architectures = (locale: Locale): ArchitecturesContent => withExtra(BY_LOCALE[locale] ?? en, locale);
export type { ArchitecturesContent } from "./types";
