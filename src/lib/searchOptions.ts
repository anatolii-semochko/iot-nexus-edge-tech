// The site search's MiniSearch options - one place for the index (scripts/search-index.mjs, at the build)
// and the header's box (components/SiteSearch.astro, in the browser): the same fields, the same weights.
export const SEARCH_FIELDS = ["title", "heading", "text"];
export const SEARCH_STORE = ["url", "title", "heading", "excerpt", "area"];
// the page's title weighs most, a section's heading more than its text; a word's start matches; a typo
// is forgiven in a word of 4+ letters (a fifth of its length); every word must be found
export const SEARCH_OPTIONS = {
  boost: { title: 3, heading: 2 },
  prefix: true,
  fuzzy: (term: string) => (term.length >= 4 ? 0.2 : 0),
  combineWith: "AND" as const,
};
// the results shown at most, and at most this many sections of one page
export const SEARCH_LIMIT = 12;
export const SEARCH_PER_PAGE = 2;
