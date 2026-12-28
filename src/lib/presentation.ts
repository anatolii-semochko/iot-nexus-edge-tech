// The downloadable presentations (public/presentations/<deck>-<lang>.pdf, made by scripts/build-presentations.mjs):
// a language without its file has no button.
import fs from "node:fs";
import path from "node:path";
import type { Locale } from "../i18n/config";

export type Deck = "aquarium-makers" | "machine-renovators";

export function presentation(deck: Deck, locale: Locale): { href: string; size: string } | null {
  const href = `/presentations/nexus-edge-${deck}-${locale}.pdf`;
  try {
    const mb = fs.statSync(path.join(process.cwd(), "public", href)).size / 1e6;
    return { href, size: `PDF, ${mb.toLocaleString(locale, { maximumFractionDigits: 1 })} ${locale === "uk" ? "МБ" : "MB"}` };
  } catch {
    return null;
  }
}
