// One look for the site's links (styles/links.css, AGENTS.md "Links"). A page that styles its own text link
// or underlines one stops the build - a rule in the documents alone did not hold (2026-12-31).
import { readdirSync, readFileSync } from "node:fs";

const ROOT = new URL("../src/", import.meta.url).pathname;
// the one place with the links' look; the slides are a printed deck with a look of their own
const OWN = ["styles/links.css", "styles/slides.css"];
const RULES = [
  [/text-decoration(-line)?:\s*(?!none)[^;}]*underline/, "an underline - links have none"],
  [/class="[^"]*\b(more-link|sec-more|text-link|proof-more|talk)\b/, "an old link class - use link-more"],
  [/(^|[\s,}])\.(link-more|title-link|back|toc a)(:hover|:focus-visible)?\s*\{[^}]*(^|[\s;{])(color|font-weight|border|background)\s*:/, "the shared link's look is in styles/links.css"],
  [/a:not\(\[class\]\)/, "a:not([class]) never matches - Astro adds a class to every element"],
  [/<a href=[^>]*>(?:(?!<\/a>).)*(&rarr;|→)\s*<\/a>/, "an arrow in a text link - links have none"],
];

const errors = [];
for (const file of readdirSync(ROOT, { recursive: true })) {
  if (!/\.(astro|css)$/.test(file) || OWN.includes(file)) continue;
  readFileSync(ROOT + file, "utf8").split("\n").forEach((line, i) => {
    for (const [pattern, why] of RULES) if (pattern.test(line)) errors.push(`src/${file}:${i + 1}: ${why}`);
  });
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("links: one look, no underlines");
