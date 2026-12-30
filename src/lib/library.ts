// The public Library catalog (AGENTS.md section 3): read at build time
// from the Rasbora CORE repo's `devices/` tree - every package folder
// with a `library.json` ({id, name, description}); its kind by where it
// lives (nodes/, standalone/, processes/); a node's `node.yaml` (supports,
// devices by role); its `docs/README.md`. Only the public CORE is read -
// a private project's packages never reach the site.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { Marked, type Tokens } from "marked";
import { parse as parseYaml } from "yaml";

export type LibraryKind = "node" | "device" | "process";

export interface LibraryItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  kind: LibraryKind;
  folder: string; // relative to devices/
  supports: string[];
  roles: { role: string; type: string }[];
  readmeHtml: string | null;
  // the package's other documents shown under the README (docs/wiring.md, firmware/README.md, pcb/README.md -
  // whichever exist), each under its own anchor
  docs: { id: string; html: string }[];
  sourceUrl: string | null;
}

/** A package's own file a document links to (a picture, a PDF, a fab archive...) - served at
 * /library-files/<slug>/<rel> (pages/library-files/[...path].ts). */
export interface LibraryAsset {
  slug: string;
  rel: string;
  abs: string;
}

// the documents a package page shows, in order; the first one is the README (no anchor of its own)
const DOC_FILES: { rel: string; id: string }[] = [
  { rel: "docs/README.md", id: "readme" },
  { rel: "docs/wiring.md", id: "doc-wiring" },
  { rel: "firmware/README.md", id: "doc-firmware" },
  { rel: "pcb/README.md", id: "doc-pcb" },
];
// the files served from the package itself; anything else (code, folders) links to the source repo
const ASSET_EXT = /\.(png|jpe?g|webp|svg|gif|pdf|zip|csv)$/i;

const corePath = () => path.resolve(import.meta.env.RASBORA_PATH ?? import.meta.env.NEXUS_EDGE_PATH ?? "../nexus-edge");
const sourceBase = () => import.meta.env.PUBLIC_CORE_REPO_URL as string | undefined;
const sourceBranch = () => (import.meta.env.PUBLIC_CORE_REPO_BRANCH as string | undefined) ?? "main";

const kindOf = (folder: string): LibraryKind | null =>
  folder.startsWith("nodes/") ? "node" : folder.startsWith("standalone/") ? "device" : folder.startsWith("processes/") ? "process" : null;

function walk(dir: string, root: string, out: string[]): void {
  for (const entry of readdirSync(dir)) {
    const abs = path.join(dir, entry);
    if (!statSync(abs).isDirectory() || entry === "node_modules" || entry === "firmware") continue;
    if (existsSync(path.join(abs, "library.json"))) out.push(path.relative(root, abs).split(path.sep).join("/"));
    walk(abs, root, out);
  }
}

let cache: LibraryItem[] | null = null;
const assets = new Map<string, LibraryAsset>();

/** A package document rendered to HTML, its relative links rewritten: a rendered sibling document - its
 * anchor; the package's own picture / PDF / archive - /library-files/; another package's README - its page;
 * anything else in the package (code, a folder) - the source repo; outside links as they are. */
function renderDoc(
  text: string,
  item: { slug: string; folder: string; abs: string },
  docRel: string,
  rendered: Set<string>,
  folderToSlug: Map<string, string>,
): string {
  const base = sourceBase();
  const fix = (href: string): string => {
    if (!href || /^([a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) return href;
    const [target, hash] = href.split("#");
    const rel = path.posix.normalize(path.posix.join(path.posix.dirname(docRel), decodeURI(target)));
    if (rel.startsWith("..")) {
      // another package: devices/<folder>/... relative to this one's
      const other = path.posix.normalize(path.posix.join(item.folder, rel));
      for (const [folder, slug] of folderToSlug) {
        // relative - the page's own language kept (/uk/library/a/ -> /uk/library/b/; 2026-12-01)
        if (other === `${folder}/docs/README.md`) return `../${slug}/`;
      }
      return base ? `${base}/blob/${sourceBranch()}/devices/${other}` : href;
    }
    const doc = DOC_FILES.find((d) => d.rel === rel);
    if (doc && rendered.has(rel)) return `#${doc.id}`;
    const abs = path.join(item.abs, rel);
    if (ASSET_EXT.test(rel) && existsSync(abs) && statSync(abs).isFile()) {
      assets.set(`${item.slug}/${rel}`, { slug: item.slug, rel, abs });
      return `/library-files/${item.slug}/${rel}`;
    }
    if (base && existsSync(abs)) {
      const kind = statSync(abs).isDirectory() ? "tree" : "blob";
      return `${base}/${kind}/${sourceBranch()}/devices/${item.folder}/${rel.replace(/\/$/, "")}${hash ? `#${hash}` : ""}`;
    }
    return href;
  };
  const md = new Marked({
    walkTokens: (token) => {
      // the page has its own h1 (the package's name): the document's headings one level down (2026-12-01, SEO -
      // one h1 a page)
      if (token.type === "heading") {
        const h = token as Tokens.Heading;
        h.depth = Math.min(6, h.depth + 1);
      }
      if (token.type === "link" || token.type === "image") {
        const t = token as Tokens.Link | Tokens.Image;
        t.href = fix(t.href);
      }
    },
  });
  return md.parse(text, { async: false }) as string;
}

/** Every package file the documents link to (built by libraryItems()). */
export function libraryAssets(): LibraryAsset[] {
  libraryItems();
  return [...assets.values()];
}

/** Every public package, nodes first, then by name. */
export function libraryItems(): LibraryItem[] {
  if (cache) return cache;
  const root = path.join(corePath(), "devices");
  if (!existsSync(root)) throw new Error(`the Rasbora CORE repo is not at ${corePath()} (RASBORA_PATH)`);
  const folders: string[] = [];
  walk(root, root, folders);
  const items: LibraryItem[] = [];
  const folderToSlug = new Map<string, string>();
  for (const folder of folders) {
    if (!kindOf(folder)) continue;
    const meta = JSON.parse(readFileSync(path.join(root, folder, "library.json"), "utf8")) as { id: string };
    folderToSlug.set(folder, meta.id);
  }
  for (const folder of folders) {
    const kind = kindOf(folder);
    if (!kind) continue;
    const abs = path.join(root, folder);
    const meta = JSON.parse(readFileSync(path.join(abs, "library.json"), "utf8")) as { id: string; name: string; description?: string };
    const nodeYamlPath = path.join(abs, "node.yaml");
    const nodeYaml = existsSync(nodeYamlPath)
      ? (parseYaml(readFileSync(nodeYamlPath, "utf8")) as { supports?: string[]; devices?: { role: string; type: string }[] })
      : {};
    const base = sourceBase();
    const present = DOC_FILES.filter((d) => existsSync(path.join(abs, d.rel)));
    const rendered = new Set(present.map((d) => d.rel));
    const ctx = { slug: meta.id, folder, abs };
    const html = (rel: string) => renderDoc(readFileSync(path.join(abs, rel), "utf8"), ctx, rel, rendered, folderToSlug);
    const readme = present.find((d) => d.id === "readme");
    items.push({
      id: meta.id,
      // the catalog's own id ("node-control-node") - unique and stable, unlike a folder name
      slug: meta.id,
      name: meta.name,
      description: meta.description ?? "",
      kind,
      folder,
      supports: nodeYaml.supports ?? [],
      roles: (nodeYaml.devices ?? []).map((d) => ({ role: d.role, type: d.type })),
      readmeHtml: readme ? html(readme.rel) : null,
      docs: present.filter((d) => d.id !== "readme").map((d) => ({ id: d.id, html: html(d.rel) })),
      sourceUrl: base ? `${base}/tree/${sourceBranch()}/devices/${folder}` : null,
    });
  }
  const order: Record<LibraryKind, number> = { node: 0, process: 1, device: 2 };
  cache = items.sort((a, b) => order[a.kind] - order[b.kind] || a.name.localeCompare(b.name));
  return cache;
}
