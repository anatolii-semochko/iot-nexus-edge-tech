// The demo's remote sites (README.md): each reports its aquarium over the link's interface and takes the changes waiting.
import { readdirSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

import { Site, type SiteFile } from "./site.ts";

const API = process.env.API_URL!;
const SERVICE = { "x-service-token": process.env.SERVICE_API_TOKEN! };
const RETRY_MS = 15_000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const log = (site: string, text: string) => console.log(`${new Date().toISOString()} ${site}: ${text}`);

async function newKey(processName: string): Promise<string> {
  const processes = (await (await fetch(`${API}/processes`, { headers: SERVICE })).json()) as { id: number; name: string; kind: string }[];
  const p = processes.find((x) => x.kind === "remote-system" && x.name === processName);
  if (!p) throw new Error(`no Remote System process "${processName}"`);
  const res = await fetch(`${API}/fleet/systems/${p.id}/key`, { method: "POST", headers: SERVICE });
  if (!res.ok) throw new Error(`no key: ${res.status}`);
  return ((await res.json()) as { token: string }).token;
}

async function run(file: SiteFile): Promise<void> {
  const site = new Site(file);
  let token: string | null = null;
  let results: { id: string; ok: boolean; error?: string }[] = [];
  const done = new Map<string, { id: string; ok: boolean; error?: string }>();
  let wait = 0;
  for (;;) {
    await sleep(wait);
    wait = file.reportSeconds * 1000;
    const now = Date.now();
    if (token && !site.online(now)) continue;
    try {
      token ??= await newKey(file.process);
      const report = { version: 1, system: { name: file.process }, sentAt: new Date(now).toISOString(), objects: [await site.object(now)], results };
      const res = await fetch(`${API}/link/v1/report`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Content-Encoding": "gzip", Authorization: `Bearer ${token}` },
        body: new Uint8Array(gzipSync(JSON.stringify(report))),
      });
      if (res.status === 401) token = null;
      if (!res.ok) throw new Error(`the report was not taken: ${res.status}`);
      const { changes } = (await res.json()) as { changes: { id: string }[] };
      results = [];
      for (const c of changes) {
        // made once; a repeated one is only answered again
        if (!done.has(c.id)) {
          try {
            site.apply(c, Date.now());
            done.set(c.id, { id: c.id, ok: true });
          } catch (err) {
            done.set(c.id, { id: c.id, ok: false, error: (err as Error).message });
          }
          log(file.key, `change ${c.id}: ${done.get(c.id)!.ok ? "applied" : done.get(c.id)!.error}`);
        }
        results.push(done.get(c.id)!);
      }
      // the results and the state after them at once
      if (changes.length > 0) wait = 1000;
    } catch (err) {
      log(file.key, (err as Error).message);
      wait = RETRY_MS;
    }
  }
}

const dir = new URL("./sites/", import.meta.url);
for (const name of readdirSync(dir).filter((f) => f.endsWith(".json"))) void run(JSON.parse(readFileSync(new URL(name, dir), "utf8")) as SiteFile);
