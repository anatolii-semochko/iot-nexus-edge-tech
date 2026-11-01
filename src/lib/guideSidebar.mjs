// The docs' sidebar from the user guide's tree (iot AGENTS_TO_DO.md 2026-10-31): the Nexus Edge repo's
// docs/guide (see scripts/sync-docs.mjs) - a folder is a group labelled by its index.md's title in every
// language, its index page first, then its pages and sub-groups by their front matter `order`. Used by
// astro.config.mjs at build time (Starlight's autogenerate would label a group by its folder's name).
import fs from "node:fs";
import path from "node:path";

const LOCALES = ["uk", "de", "es"];
const OVERVIEW = { label: "Overview", translations: { uk: "Огляд", de: "Übersicht", es: "Resumen" } };

const frontOf = (file) => {
  if (!fs.existsSync(file)) return {};
  const m = fs.readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---/);
  const meta = {};
  for (const line of (m?.[1] ?? "").split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].replace(/^"(.*)"$/, "$1").replace(/\\"/g, '"');
  }
  return meta;
};

/** The labels of a page in every language: { label, translations }. */
const labelsOf = (guide, rel) => {
  const translations = {};
  for (const l of LOCALES) {
    const t = frontOf(path.join(guide, l, rel)).title;
    if (t) translations[l] = t;
  }
  return { label: frontOf(path.join(guide, rel)).title ?? rel, translations };
};

const slugOf = (rel) => `docs/${rel.replace(/(^|\/)index\.md$/, "").replace(/\.md$/, "")}`.replace(/\/$/, "");

/** A folder's sidebar items (the root's language folders skipped). */
const itemsOf = (guide, relDir) => {
  const dir = path.join(guide, relDir);
  const entries = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.join(relDir, e.name);
    if (e.isDirectory()) {
      if ((!relDir && LOCALES.includes(e.name)) || e.name.startsWith("_")) continue;
      const index = path.join(rel, "index.md");
      const { label, translations } = labelsOf(guide, index);
      const order = Number(frontOf(path.join(guide, index)).order ?? 999);
      const items = [];
      // the section's own page first - "Overview" (the group itself carries the section's title)
      if (fs.existsSync(path.join(guide, index))) items.push({ ...OVERVIEW, slug: slugOf(index) });
      items.push(...itemsOf(guide, rel));
      entries.push({ order, item: { label, translations, items } });
    } else if (e.name.endsWith(".md") && !(relDir && e.name === "index.md")) {
      entries.push({ order: Number(frontOf(path.join(guide, rel)).order ?? 999), item: { ...labelsOf(guide, rel), slug: slugOf(rel) } });
    }
  }
  return entries.sort((a, b) => a.order - b.order).map((e) => e.item);
};

/** The docs' sidebar group, or null without the guide (the build then has no docs pages either). */
export const guideSidebar = (corePath) => {
  const guide = path.join(corePath, "docs", "guide");
  if (!fs.existsSync(guide)) return null;
  return { label: "Docs", translations: { uk: "Документація", de: "Dokumentation", es: "Documentación" }, items: itemsOf(guide, "") };
};
