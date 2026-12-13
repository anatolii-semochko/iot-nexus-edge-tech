// The site search's index (iot AGENTS_TO_DO.md, long task 15, 2026-11-09): after the build, every page of
// a language cut into its sections (a heading and the text under it) and indexed by MiniSearch - one file
// per language, `dist/search/<lang>.json`, loaded by the header's search box on its first use
// (components/SiteSearch.astro). The fields and the options are shared with the box (lib/searchOptions.ts):
// the page's title and the heading weigh more than the text; the box searches by a word's start and
// forgives a typo (fuzzy).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import MiniSearch from "minisearch";
import { parse } from "node-html-parser";
import { SEARCH_FIELDS, SEARCH_STORE } from "../src/lib/searchOptions.ts";

const LANGS = ["en", "uk", "de", "es"];
// the part of a section's text kept for the result's snippet
const EXCERPT = 280;

/** The site area a page belongs to - its header section (lib/nav.ts). */
const areaOf = (p) => {
  const first = p.split("/").filter(Boolean)[0] ?? "";
  if (first === "docs") return "docs";
  if (first === "library") return "library";
  if (first === "solutions" || first === "hardware") return "solutions";
  if (first === "author") return "author";
  return "platform";
};

const clean = (s) => s.replace(/\s+/g, " ").trim();

/** A page's sections: [{ anchor, heading, text }] - the text before the first heading under the title. */
const sectionsOf = (main, title) => {
  // not the page's own text: scripts, menus, the docs' section-pages list (.ne-sub), the prev / next links
  for (const el of main.querySelectorAll("script, style, nav, svg, .sl-anchor-link, .pagination-links, mobile-starlight-toc, .ne-toc-results, aside.right-sidebar, .ne-sub")) el.remove();
  const out = [{ anchor: "", heading: title, text: "" }];
  // the text before the title (a back link, the eyebrow) - not the page's
  let started = !main.querySelector("h1");
  const walk = (node) => {
    for (const child of node.childNodes) {
      if (child.nodeType === 3) {
        // decoded (&gt; -> >)
        if (started) out[out.length - 1].text += " " + child.text;
        continue;
      }
      if (child.nodeType !== 1) continue;
      const tag = child.tagName?.toLowerCase();
      if ((tag === "h2" || tag === "h3") && clean(child.text)) {
        out.push({ anchor: child.getAttribute("id") ?? "", heading: clean(child.text), text: "" });
        continue;
      }
      if (tag === "h1") {
        started = true;
        continue;
      }
      walk(child);
    }
  };
  walk(main);
  return out.map((s) => ({ ...s, text: clean(s.text) })).filter((s) => s.text || s.anchor);
};

export const buildSearchIndex = (dist) => {
  const docs = Object.fromEntries(LANGS.map((l) => [l, []]));
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) walk(f);
      else if (e.name === "index.html") {
        const rel = "/" + path.relative(dist, path.dirname(f)).split(path.sep).join("/");
        const url = rel === "/" ? "/" : rel + "/";
        const lang = LANGS.find((l) => l !== "en" && url.startsWith(`/${l}/`)) ?? "en";
        const local = lang === "en" ? url : url.slice(lang.length + 1);
        if (local === "/404/" || local.startsWith("/search/")) continue;
        const html = parse(fs.readFileSync(f, "utf8"));
        if (html.querySelector('meta[http-equiv="refresh"]')) continue;
        const title = clean(html.querySelector("main h1")?.text ?? html.querySelector("title")?.text.replace(/\s*[|·-]\s*Nexus Edge\s*$/, "") ?? "");
        const main = html.querySelector("main");
        if (!main || !title) continue;
        sectionsOf(main, title).forEach((s, i) => {
          docs[lang].push({
            id: `${url}#${s.anchor || i}`,
            // a heading with no id - the browser's text fragment scrolls to it
            url: s.anchor ? `${url}#${s.anchor}` : i > 0 ? `${url}#:~:text=${encodeURIComponent(s.heading)}` : url,
            title,
            heading: s.heading === title ? "" : s.heading,
            text: s.text,
            excerpt: s.text.slice(0, EXCERPT),
            area: areaOf(local),
          });
        });
      }
    }
  };
  walk(dist);
  const outDir = path.join(dist, "search");
  fs.mkdirSync(outDir, { recursive: true });
  const sizes = {};
  for (const lang of LANGS) {
    const ms = new MiniSearch({ fields: SEARCH_FIELDS, storeFields: SEARCH_STORE });
    ms.addAll(docs[lang]);
    const json = JSON.stringify(ms);
    fs.writeFileSync(path.join(outDir, `${lang}.json`), json);
    sizes[lang] = `${docs[lang].length} sections, ${Math.round(json.length / 1024)} KB`;
  }
  return sizes;
};

/** The Astro integration: the index after every build. */
export default function searchIndex() {
  return {
    name: "ne-search-index",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const sizes = buildSearchIndex(fileURLToPath(dir));
        logger.info(`search index: ${Object.entries(sizes).map(([l, s]) => `${l} ${s}`).join("; ")}`);
      },
    },
  };
}
