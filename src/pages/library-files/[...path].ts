// A Library package's own files its documents link to - the pictures, the schematics' PDFs, the PCB fab
// archives, the BOMs (lib/library.ts libraryAssets()) - copied from the CORE repo into the build.
import { readFileSync } from "node:fs";
import type { APIRoute } from "astro";
import { libraryAssets } from "../../lib/library";

const TYPES: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  svg: "image/svg+xml",
  gif: "image/gif",
  pdf: "application/pdf",
  zip: "application/zip",
  csv: "text/csv; charset=utf-8",
};

export const getStaticPaths = () =>
  libraryAssets().map((a) => ({ params: { path: `${a.slug}/${a.rel}` }, props: { abs: a.abs } }));

export const GET: APIRoute = ({ props }) => {
  const abs = props.abs as string;
  const ext = abs.split(".").pop()?.toLowerCase() ?? "";
  return new Response(readFileSync(abs), { headers: { "Content-Type": TYPES[ext] ?? "application/octet-stream" } });
};
