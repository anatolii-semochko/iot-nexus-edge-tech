// The public Library catalog (AGENTS.md section 3): read at build time
// from the Nexus Edge CORE repo's `devices/` tree - every package folder
// with a `library.json` ({id, name, description}); its kind by where it
// lives (nodes/, standalone/, processes/); a node's `node.yaml` (supports,
// devices by role); its `docs/README.md`. Only the public CORE is read -
// a private project's packages never reach the site.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { marked } from "marked";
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
  sourceUrl: string | null;
}

const corePath = () => path.resolve(import.meta.env.NEXUS_EDGE_PATH ?? "../nexus-edge");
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

/** Every public package, nodes first, then by name. */
export function libraryItems(): LibraryItem[] {
  if (cache) return cache;
  const root = path.join(corePath(), "devices");
  if (!existsSync(root)) throw new Error(`the Nexus Edge CORE repo is not at ${corePath()} (NEXUS_EDGE_PATH)`);
  const folders: string[] = [];
  walk(root, root, folders);
  const items: LibraryItem[] = [];
  for (const folder of folders) {
    const kind = kindOf(folder);
    if (!kind) continue;
    const abs = path.join(root, folder);
    const meta = JSON.parse(readFileSync(path.join(abs, "library.json"), "utf8")) as { id: string; name: string; description?: string };
    const nodeYamlPath = path.join(abs, "node.yaml");
    const nodeYaml = existsSync(nodeYamlPath)
      ? (parseYaml(readFileSync(nodeYamlPath, "utf8")) as { supports?: string[]; devices?: { role: string; type: string }[] })
      : {};
    const readmePath = path.join(abs, "docs", "README.md");
    const base = sourceBase();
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
      readmeHtml: existsSync(readmePath) ? (marked.parse(readFileSync(readmePath, "utf8"), { async: false }) as string) : null,
      sourceUrl: base ? `${base}/tree/${sourceBranch()}/devices/${folder}` : null,
    });
  }
  const order: Record<LibraryKind, number> = { node: 0, process: 1, device: 2 };
  cache = items.sort((a, b) => order[a.kind] - order[b.kind] || a.name.localeCompare(b.name));
  return cache;
}
