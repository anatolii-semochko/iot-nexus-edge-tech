// A screenshot's width and height for its <img> (2026-12-02, the SEO audit: the site's own pages showed the
// guide's screenshots without them - the layout moved while they loaded). Read from the WebP's header in
// public/ (scripts/sync-docs.mjs copies the shots there before the build); unknown - no attributes.
import fs from "node:fs";
import path from "node:path";

const cache = new Map<string, { width: number; height: number } | Record<string, never>>();

function webpSize(file: string): { width: number; height: number } | null {
  let b: Buffer;
  try {
    b = fs.readFileSync(file);
  } catch {
    return null;
  }
  if (b.length < 30 || b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
  const kind = b.toString("ascii", 12, 16);
  if (kind === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  if (kind === "VP8L") {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (kind === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  return null;
}

/** `{ width, height }` of a public image by its URL ("/docs-screens/x-light.webp"); {} - not known. */
export function sizeOf(url: string): { width: number; height: number } | Record<string, never> {
  if (!cache.has(url)) cache.set(url, webpSize(path.join(process.cwd(), "public", url.replace(/^\//, ""))) ?? {});
  return cache.get(url)!;
}
