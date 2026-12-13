// Which languages a page is really written in (2026-12-02, the SEO audit: the energy-costs and slow-processes pages
// served their English under /de/ and /es/). A path listed here has its own text in these languages only; the
// other language versions show the English - canonical to it, not indexed, left out of the sitemap and of
// hreflang. Not listed - every language. The Library - English only. Plain JS: the Astro config reads it too.
export const PAGE_LOCALES = {
  "/library/": ["en"],
};

/** The languages the path (without its locale prefix) is written in; null - all of them. */
export function writtenIn(path) {
  for (const [p, locales] of Object.entries(PAGE_LOCALES)) if (path === p.slice(0, -1) || path.startsWith(p)) return locales;
  return null;
}
