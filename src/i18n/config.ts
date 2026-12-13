// The site's languages (AGENTS.md section 2): English at the root, the
// others under their prefix. Starlight owns the docs' i18n with the same
// set (astro.config.mjs); the product pages route by these helpers.

export const LOCALES = ["en", "es", "de", "uk"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  uk: "Українська",
};

// the short form the switcher shows
export const LOCALE_SHORT: Record<Locale, string> = { en: "EN", es: "ES", de: "DE", uk: "UK" };

/** The non-default locales - the `[lang]` routes' static paths. */
export const prefixedLocales = () => LOCALES.filter((l) => l !== DEFAULT_LOCALE).map((lang) => ({ params: { lang }, props: { locale: lang } }));

/** A site path ("/platform/") in a locale ("/de/platform/"). */
// the sections whose content is only in English (2026-12-01, the user: the Library and the packages' READMEs):
// each language has its address (the interface in the visitor's language - the user keeps it, 2026-12-01), but
// only the English page is indexed - the others canonical to it, noindex, out of the sitemap, hreflang en only
import { writtenIn } from "./coverage.mjs";

/** The languages the path is written in (i18n/coverage.mjs) - every language unless listed there. */
export const localesOf = (path: string): Locale[] => (writtenIn(path) as Locale[] | null) ?? [...LOCALES];
/** The section is English only (the Library). */
export const englishOnly = (path: string) => {
  const l = writtenIn(path);
  return !!l && l.length === 1 && l[0] === DEFAULT_LOCALE;
};

export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return locale === DEFAULT_LOCALE ? clean : `/${locale}${clean === "/" ? "/" : clean}`;
}

/** The locale a URL path is in, and the path without the locale prefix. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  if ((LOCALES as readonly string[]).includes(first) && first !== DEFAULT_LOCALE) {
    return { locale: first as Locale, path: `/${rest.join("/")}` };
  }
  return { locale: DEFAULT_LOCALE, path: pathname };
}
