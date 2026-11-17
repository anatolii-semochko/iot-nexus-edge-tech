// The aquarium pages' texts by locale (de / es translated from the English, 2026-11-17).
import type { Locale } from "../config";
import type { AqContent, AqMore } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { moreEn } from "./more-en";
import { moreUk } from "./more-uk";
import { de } from "./de";
import { es } from "./es";
import { moreDe } from "./more-de";
import { moreEs } from "./more-es";

type Base = Omit<AqContent, "calibration" | "guides" | "articles" | "groups">;

/** The first round's content with the second's pages and sections joined in. */
const merge = (base: Base, more: AqMore): AqContent => ({
  ...base,
  calibration: more.calibration,
  guides: more.guides,
  articles: more.articles,
  groups: more.groups,
  list: [
    ...more.pages.filter((p) => p.group === "guide"),
    ...base.list.map((d) => ({ ...d, sections: [...d.sections, ...(more.extra[d.slug] ?? [])] })),
    ...more.pages.filter((p) => p.group !== "guide"),
  ],
});

const BY_LOCALE: Partial<Record<Locale, AqContent>> = {
  en: merge(en, moreEn),
  uk: merge(uk, moreUk),
  de: merge(de, moreDe),
  es: merge(es, moreEs),
};

export const aquarium = (locale: Locale): AqContent => BY_LOCALE[locale] ?? BY_LOCALE.en!;
export type { AqContent, AqDirection } from "./types";
