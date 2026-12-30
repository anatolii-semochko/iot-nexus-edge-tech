#!/usr/bin/env node
// The docs' one source (iot AGENTS_TO_DO.md 2026-10-31): the user guide lives in the Rasbora repo
// (RASBORA_PATH/docs/guide - English; docs/guide/<lang>/ - its translations, the same tree) and is
// copied here before every build / dev run into Starlight's docs (src/content/docs/docs/ and
// src/content/docs/<lang>/docs/ - generated, gitignored). The guide is a tree: a folder is a section
// (its index.md - the section's own page), any depth. A page's place among its siblings - its front
// matter `order` (a translation without one takes the English page's), turned into Starlight's
// `sidebar.order`. A page without a translation falls back to English (Starlight's own fallback).
// The language folders' names (LOCALES) are never sections.
// The projects' own guide parts (GUIDE_PARTS - their docs/guide, comma-separated, relative to the site;
// 2026-11-10: the aquarium package's pages live in its own, private repo) - the same tree, added over the
// core's guide with their screenshots.
// The site's own pages (docs-overlay/, the same tree - the core knows no demo, 2026-11-01): added over
// the guide, e.g. the roles with their links into the demo - a link `demo:<query>` becomes
// PUBLIC_DEMO_URL with that query (`[the owner](demo:?account=owner)`).
import fs from "node:fs";
import path from "node:path";
import { loadEnv } from "vite";

Object.assign(process.env, { ...loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), ""), ...process.env });
const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CORE = path.resolve(SITE, process.env.RASBORA_PATH ?? process.env.NEXUS_EDGE_PATH ?? "../nexus-edge");
const GUIDE = path.join(CORE, "docs", "guide");
const CONTENT = path.join(SITE, "src", "content", "docs");
const LOCALES = ["uk", "de", "es"];
const OVERLAY = path.join(SITE, "docs-overlay");
const DEMO_URL = (process.env.PUBLIC_DEMO_URL ?? "").replace(/\/$/, "");
const PARTS = (process.env.GUIDE_PARTS ?? "")
  .split(",")
  .map((p) => p.trim())
  .filter(Boolean)
  .map((p) => path.resolve(SITE, p))
  .filter((p) => {
    if (fs.existsSync(p)) return true;
    console.warn(`sync-docs: no guide part at ${p} (GUIDE_PARTS) - skipped`);
    return false;
  });

if (!fs.existsSync(GUIDE)) {
  console.error(`sync-docs: no guide at ${GUIDE} (RASBORA_PATH)`);
  process.exit(1);
}

/** Every page under dir as relative paths ("energy/strategies.md"); the root's language folders skipped. */
const pagesOf = (dir, root = dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if ((dir === root && LOCALES.includes(e.name)) || e.name.startsWith("_")) continue;
      pagesOf(p, root, out);
    } else if (e.name.endsWith(".md")) out.push(path.relative(root, p));
  }
  return out;
};

const frontMatter = (text) => {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  return { head: m ? m[1] : "", body: m ? text.slice(m[0].length) : text };
};
const orderOf = (head) => head.match(/^order:\s*(\d+)/m)?.[1];

/** The page for Starlight: `order` -> `sidebar.order` (its own, else the English page's). */
// a screenshot mark - ![caption](screen:<name>) - as the light and the dark image, the theme's shown
// (src/styles/starlight.css .ne-shot); the images - public/docs-screens/ (copied below)
const SHOT = /!\[([^\]]*)\]\(screen:([\w-]+)\)/g;
// a WebP's width and height from its header (VP8 / VP8L / VP8X) - the image tags carry them, so the page does not
// jump while the screenshots load (2026-12-01, SEO - the layout shift); null - not a WebP read
function webpSize(file) {
  let b;
  try {
    b = fs.readFileSync(file);
  } catch {
    return null;
  }
  if (b.length < 30 || b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
  const kind = b.toString("ascii", 12, 16);
  if (kind === "VP8X") return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  if (kind === "VP8L") {
    const bits = b.readUInt32LE(21);
    return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (kind === "VP8 ") return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  return null;
}
// the screenshots' folders: the core's, the parts', the site's (the same as copied below)
const shotDirs = [path.join(GUIDE, "_screens"), ...PARTS.map((p) => path.join(p, "_screens")), path.join(OVERLAY, "_screens")];
const shotSize = (file) => {
  for (const dir of shotDirs) {
    const size = webpSize(path.join(dir, file));
    if (size) return size;
  }
  return null;
};
const shotHtml = (_, alt, name) =>
  ["light", "dark"]
    .map((t) => {
      const size = shotSize(`${name}-${t}.webp`);
      const dims = size ? ` width="${size.w}" height="${size.h}"` : "";
      // a phone's upright frame (2026-12-02, "The demo on a phone") - narrow, a few in a row (starlight.css)
      const phone = name.startsWith("phone-") && size && size.h > size.w ? " ne-shot-phone" : "";
      return `<img class="ne-shot ne-shot-${t}${phone}" src="/docs-screens/${name}-${t}.webp" alt="${alt.replace(/"/g, "&quot;")}"${dims} loading="lazy" />`;
    })
    .join("");

// a link into the demo - its address from the site's env (no demo configured - the text alone), the
// page's language added (`lang=` - the application opens in it; src/lib/demo.ts, the same for the pages)
const DEMO_LINK = /\[([^\]]*)\]\(demo:([^)]*)\)/g;
const demoLinkOf = (lang) => (_, text, query) => {
  if (!DEMO_URL) return text;
  const [q, hash = ""] = query.replace(/^\?/, "").split("#");
  const params = new URLSearchParams(q);
  params.set("lang", lang);
  return `[${text}](${DEMO_URL}/?${params}${hash ? `#${hash}` : ""})`;
};

const forStarlight = (text, fallbackOrder, lang = "en") => {
  const { head, body: raw } = frontMatter(text);
  const body = raw.replace(SHOT, shotHtml).replace(DEMO_LINK, demoLinkOf(lang));
  const order = orderOf(head) ?? fallbackOrder;
  const kept = head
    .split("\n")
    .filter((l) => !/^order:/.test(l))
    .join("\n");
  return `---\n${kept}${order ? `\nsidebar:\n  order: ${order}` : ""}\n---\n${body}`;
};

const ordersOf = (root) => pagesOf(root).map((rel) => [rel, orderOf(frontMatter(fs.readFileSync(path.join(root, rel), "utf8")).head)]);
const english = new Map([...ordersOf(GUIDE), ...PARTS.flatMap((p) => ordersOf(p)), ...ordersOf(OVERLAY)]);

const copyTree = (from, to, clean = true, lang = "en") => {
  if (clean) fs.rmSync(to, { recursive: true, force: true });
  const pages = pagesOf(from);
  for (const rel of pages) {
    const target = path.join(to, rel);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, forStarlight(fs.readFileSync(path.join(from, rel), "utf8"), english.get(rel), lang));
  }
  return pages.length;
};

const counts = [`en ${copyTree(GUIDE, path.join(CONTENT, "docs"))}`];
for (const l of LOCALES) counts.push(`${l} ${copyTree(path.join(GUIDE, l), path.join(CONTENT, l, "docs"), true, l)}`);
// the projects' parts over the core's
for (const part of PARTS) {
  counts.push(`${path.basename(path.resolve(part, "../.."))} ${copyTree(part, path.join(CONTENT, "docs"), false)}`);
  for (const l of LOCALES) copyTree(path.join(part, l), path.join(CONTENT, l, "docs"), false, l);
}
// the site's own pages over the guide
const overlay = pagesOf(OVERLAY);
for (const rel of overlay) {
  const target = path.join(CONTENT, "docs", rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, forStarlight(fs.readFileSync(path.join(OVERLAY, rel), "utf8"), english.get(rel)));
}
for (const l of LOCALES) copyTree(path.join(OVERLAY, l), path.join(CONTENT, l, "docs"), false, l);
counts.push(`site ${overlay.length}`);
// the screenshots (docs/guide/_screens) - served as they are
const shotsFrom = path.join(GUIDE, "_screens");
const shotsTo = path.join(SITE, "public", "docs-screens");
fs.rmSync(shotsTo, { recursive: true, force: true });
fs.mkdirSync(shotsTo, { recursive: true });
const shots = [];
// the core's, the parts', the site's own (docs-overlay/_screens - the demo's frames)
for (const dir of [shotsFrom, ...PARTS.map((p) => path.join(p, "_screens")), path.join(OVERLAY, "_screens")]) {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".webp")) : [];
  for (const f of files) fs.copyFileSync(path.join(dir, f), path.join(shotsTo, f));
  shots.push(...files);
}
console.log(`sync-docs: ${counts.join(", ")} page(s), ${shots.length} screenshot(s) from ${path.relative(SITE, GUIDE)}`);
