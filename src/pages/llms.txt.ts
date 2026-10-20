// llms.txt (llmstxt.org) - a short map of the site for AI assistants:
// what Nexus Edge is and where the canonical pages are.
import type { APIRoute } from "astro";
import { t } from "../i18n/ui";

export const GET: APIRoute = ({ site }) => {
  const s = t("en");
  const url = (p: string) => new URL(p, site).href;
  const body = [
    "# Nexus Edge",
    "",
    `> ${s.meta.description}`,
    "",
    "## Pages",
    `- [Platform](${url("/platform/")}): ${s.platform.lead}`,
    `- [Solutions](${url("/solutions/")}): ${s.solutions.lead}`,
    `- [Library](${url("/library/")}): ${s.library.lead}`,
    `- [Docs](${url("/docs/")}): how to work with the system`,
    `- [Live demo](${url("/demo/")}): ${s.demo.lead}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
