// robots.txt - open: every page crawlable, the sitemap by the site's own URL (SITE_URL); closed
// (PUBLIC_SEARCH_INDEXING not "on"): nothing crawlable, no sitemap.
import type { APIRoute } from "astro";
import { searchIndexing } from "../lib/indexing";

export const GET: APIRoute = ({ site }) =>
  new Response(
    searchIndexing ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap-index.xml", site).href}\n` : "User-agent: *\nDisallow: /\n",
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
