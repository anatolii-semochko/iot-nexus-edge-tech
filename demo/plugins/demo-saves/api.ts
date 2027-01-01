/**
 * The demo's saved states (the user, 2027-01-01): a system that has lived for months has a list of them - the system's
 * own (Service -> Database) and every aquarium's (its Service -> Backup). saves.json says which: the name, how long ago,
 * and for an aquarium what was set otherwise then. Written once (`demo.saves` in system_settings keeps the version) - what
 * an administrator deletes stays deleted. A state can be applied only on the schema it was saved on, so after an update
 * the system's ones are written again under their names and dates.
 */
import { readFile } from "node:fs/promises";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- the api's types live in the Rasbora package, not importable from a project's plugin
type Any = any;
interface Save {
  name: string;
  daysAgo: number;
  at: string;
  set?: Record<string, Any>;
}
interface Saves {
  version: number;
  system: Save[];
  author: string;
  aquariums: Record<string, Save[]>;
}

const SETTING = "demo.saves";

const dateOf = (save: Save): Date => {
  const [hour, minute] = save.at.split(":").map(Number);
  const date = new Date();
  date.setDate(date.getDate() - save.daysAgo);
  date.setHours(hour!, minute!, (save.daysAgo * 7) % 60, 0);
  return date;
};
// `over` into `base`: objects are merged, anything else replaced
const merge = (base: Any, over: Any): Any =>
  over && typeof over === "object" && !Array.isArray(over)
    ? { ...base, ...Object.fromEntries(Object.entries(over).map(([k, v]) => [k, merge(base?.[k], v)])) }
    : over;

export default async function demoSaves(app: Any, ctx: Any): Promise<void> {
  const { pool, systemStates } = ctx;
  const saves: Saves = JSON.parse(await readFile(new URL("./saves.json", import.meta.url), "utf-8"));

  const aquariums = async () => {
    const author = (await pool.query("SELECT id FROM users WHERE username = $1", [saves.author])).rows[0]?.id ?? null;
    const { rows: nodes } = await pool.query("SELECT id, name FROM nodes WHERE type = 'aquarium-control' ORDER BY id");
    for (const node of nodes) {
      // the present state as the aquarium's own "Save" makes it (aquarium/api.ts)
      const response = await app.inject({
        method: "POST",
        url: "/aquarium-backups",
        headers: { "x-service-token": process.env.SERVICE_API_TOKEN },
        payload: { aquariumNodeId: node.id, name: "-" },
      });
      if (response.statusCode >= 300) throw new Error(`${node.name}: ${response.statusCode} ${response.body}`);
      const { rows } = await pool.query("DELETE FROM aquarium_backups WHERE id = $1 RETURNING content", [response.json().id]);
      for (const save of saves.aquariums[node.name] ?? saves.aquariums["*"] ?? []) {
        const at = dateOf(save);
        const present = rows[0].content;
        const processes = { ...present.processes };
        for (const [kind, set] of Object.entries(save.set ?? {})) if (processes[kind]) processes[kind] = merge(processes[kind], set);
        await pool.query("INSERT INTO aquarium_backups (aquarium_node_id, name, content, created_by, created_at) VALUES ($1, $2, $3, $4, $5)", [
          node.id,
          save.name,
          JSON.stringify({ ...present, createdAt: at.toISOString(), processes }),
          author,
          at,
        ]);
      }
    }
  };

  const run = async () => {
    const done = (await pool.query("SELECT value FROM system_settings WHERE key = $1", [SETTING])).rows[0]?.value?.version ?? 0;
    const names = new Set(saves.system.map((s) => s.name));
    if (done < saves.version) {
      for (const save of saves.system) await systemStates.save(save.name, dateOf(save));
      await aquariums();
      await pool.query(
        "INSERT INTO system_settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()",
        [SETTING, JSON.stringify({ version: saves.version })],
      );
      return;
    }
    for (const state of await systemStates.list())
      if (!state.compatible && names.has(state.name)) {
        await systemStates.save(state.name, new Date(state.createdAt));
        await systemStates.remove(state.filename);
      }
  };
  const safely = () => run().catch((err: Error) => app.log.error({ err }, "demo-saves: the saved states were not written"));
  let queue: Promise<void> = Promise.resolve();
  const next = () => (queue = queue.then(safely));
  app.addHook("onListen", next);
  ctx.onProjectMigrationsApplied(next);
}
