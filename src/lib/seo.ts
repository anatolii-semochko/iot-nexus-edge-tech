// The head's description for search results (2026-12-01, SEO): a page's description is often its whole lead -
// search engines cut it at ~160 characters mid-word. The meta description keeps whole sentences up to the limit;
// a first sentence over it is cut at a word with an ellipsis. The page's own text is not touched.
export const DESCRIPTION_MAX = 160;

export function metaDescription(text: string, max = DESCRIPTION_MAX): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  // sentence ends: a period, a question or an exclamation mark followed by a space
  const sentences = clean.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) ?? [clean];
  let out = "";
  for (const s of sentences) {
    const next = (out + s).trim();
    if (next.length > max) break;
    out = next + " ";
  }
  out = out.trim();
  if (out.length >= 70) return out;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max / 2)).replace(/[,;:\s-]+$/, "")}…`;
}
