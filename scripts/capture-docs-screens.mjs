// The user guide's screenshots (iot AGENTS_TO_DO.md 2026-10-31): every frame of the guide's
// docs/guide/_screens/screens.json (the Rasbora repo, RASBORA_PATH) taken from the demo, signed in
// (the platform's own pages need a person's rights), in English, in the light and the dark theme, into
// docs/guide/_screens/<name>-light.webp and -dark.webp - one English set for every language of the guide.
//
//   node scripts/capture-docs-screens.mjs [name ...]   (no names - every frame)
//
// Config (.env / the environment): CAPTURE_DEMO_URL, CAPTURE_CHROME_BIN, CAPTURE_DEBUG_PORT;
// CAPTURE_DOCS_USER, CAPTURE_DOCS_PASSWORD - the account the shots are taken as
// (never printed); RASBORA_PATH. The account's interface language is set to English for the shots and
// put back after.
// A frame: { name, path, width?, height?, click?: [texts to click in turn], js?: run before the shot,
// waitMs?, scale?: the clip rendered that many times larger (a small element, sharp - default 1),
// clip?: a CSS selector - the shot cropped to that element (clipLast: true - its last match, the
// topmost of stacked popups), steps?: [{ click: text } | { js: expression } | { wait: ms }] - in order, after `click`
// and before `js` (a popup opened by an icon button, then its tab), phone?: true - a phone (2026-12-02, the guide's
// "The demo on a phone"): a mobile device emulated - touch, the phone layout, `width` x `height` (default 390 x 844,
// a landscape one - say 844 x 390) at `dpr` (default 2), guest?: "<account>" - taken as the demo's guest of that
// account, not signed in (2026-12-02: a guest has no `simulation.view` - the units shown as real, no simulation
// tint or badge), manual?: true - only when named (2026-12-31: "Your first system" - first-* - is taken from a new,
// empty installation: CAPTURE_DEMO_URL and the account set to it for the run) }.
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envFile = path.join(root, ".env");
const env = fs.existsSync(envFile)
  ? Object.fromEntries(
      fs
        .readFileSync(envFile, "utf8")
        .split("\n")
        .filter((l) => /^[A-Z_]+=/.test(l))
        .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]),
    )
  : {};
const need = (key) => {
  const v = process.env[key] ?? env[key];
  if (!v) throw new Error(`${key} is not set`);
  return v;
};
const demoUrl = need("CAPTURE_DEMO_URL").replace(/\/$/, "");
const chromeBin = need("CAPTURE_CHROME_BIN");
const port = Number(need("CAPTURE_DEBUG_PORT"));
const core = path.resolve(root, process.env.RASBORA_PATH ?? process.env.NEXUS_EDGE_PATH ?? env.RASBORA_PATH ?? env.NEXUS_EDGE_PATH ?? "../rasbora");
const outDir = path.join(core, "docs/guide/_screens");
// the projects' guide parts (GUIDE_PARTS, as sync-docs.mjs): their frames - their own screens.json, their
// shots saved beside it
const parts = (process.env.GUIDE_PARTS ?? env.GUIDE_PARTS ?? "")
  .split(",")
  .map((p) => p.trim())
  .filter(Boolean)
  .map((p) => path.join(path.resolve(root, p), "_screens"))
  .concat([path.join(root, "docs-overlay", "_screens")]) // the site's own (the demo's) frames
  .filter((d) => fs.existsSync(path.join(d, "screens.json")));
const THEME_KEY = "coreui-free-react-admin-template-theme";
// the person's own theme choice (the core's src/theme.js, 2026-12-01) - it wins over the stack's DEFAULT_THEME
const THEME_CHOSEN_KEY = "rasbora.theme.chosen";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const frames = [outDir, ...parts].flatMap((dir) => JSON.parse(fs.readFileSync(path.join(dir, "screens.json"), "utf8")).map((f) => ({ ...f, dir })));
const only = process.argv.slice(2);
const todo = only.length ? frames.filter((f) => only.includes(f.name)) : frames.filter((f) => !f.manual);
if (!todo.length) throw new Error(`no such frame: ${only.join(", ")}`);

// sign in once - the session cookie for every shot; only guests' frames - no account needed (2026-12-29: the public
// demo's own figures - CAPTURE_DEMO_URL set to it for the run)
const signIn = todo.some((f) => !f.guest);
let cookie = "";
let before = null;
const api = (p, init = {}) => fetch(`${demoUrl}/api${p}`, { ...init, headers: { "Content-Type": "application/json", Cookie: cookie, ...init.headers } });
if (signIn) {
  const login = await fetch(`${demoUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: need("CAPTURE_DOCS_USER"), password: need("CAPTURE_DOCS_PASSWORD") }),
  });
  if (!login.ok) throw new Error(`sign-in failed: ${login.status}`);
  cookie = login.headers.getSetCookie().map((c) => c.split(";")[0]).find((c) => c.startsWith("rasbora_session="));
  before = (await (await api("/profile")).json()).language ?? null;
  await api("/profile", { method: "PATCH", body: JSON.stringify({ language: "en" }) });
}

async function shoot(frame, theme) {
  const width = frame.width ?? (frame.phone ? 390 : 1440);
  const height = frame.height ?? (frame.phone ? 844 : 900);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "ne-docs-shot-"));
  const chrome = spawn(chromeBin, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--window-size=${width},${height}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
  try {
    let target;
    for (let i = 0; i < 50 && !target; i++) {
      await sleep(200);
      try {
        target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
      } catch {
        // not up yet
      }
    }
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    let id = 0;
    const pending = {};
    ws.onmessage = (m) => {
      const d = JSON.parse(m.data);
      if (d.id && pending[d.id]) (pending[d.id](d), delete pending[d.id]);
    };
    const send = (method, params = {}) => new Promise((r) => ((pending[++id] = r), ws.send(JSON.stringify({ id, method, params }))));
    const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;
    await send("Page.enable");
    await send("Network.enable");
    if (frame.phone) {
      await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: frame.dpr ?? 2, mobile: true });
      await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    }
    if (!frame.guest) {
      const [name, value] = cookie.split("=");
      await send("Network.setCookie", { name, value, url: `${demoUrl}/`, httpOnly: true });
    }
    await send("Page.addScriptToEvaluateOnNewDocument", { source: `localStorage.setItem('${THEME_KEY}', '${theme}'); localStorage.setItem('${THEME_CHOSEN_KEY}', '${theme}'); localStorage.setItem('ne-lang', 'en')` });
    await send("Page.navigate", { url: `${demoUrl}/${frame.guest ? `?account=${encodeURIComponent(frame.guest)}` : ""}#${frame.path}` });
    await sleep(4500);
    const clickText = async (text) => {
      // the topmost popup's own controls first - a tab of the same name may sit behind it
      const ok = await evaluate(`(() => { const all = [...document.querySelectorAll('a, button, .nav-link, [role=tab], .card, .list-group-item')].filter((e) => !e.closest('.sidebar') && e.textContent.trim() === ${JSON.stringify(text)}); const modals = [...document.querySelectorAll('.modal.show')]; const top = modals[modals.length - 1]; const el = (top && all.filter((e) => top.contains(e)).pop()) || all[0]; if (el) el.click(); return !!el })()`);
      if (!ok) console.warn(`  ${frame.name}: "${text}" not found`);
      await sleep(1500);
    };
    for (const text of frame.click ?? []) await clickText(text);
    for (const step of frame.steps ?? []) {
      if (step.click) await clickText(step.click);
      else if (step.js) (await evaluate(step.js), await sleep(1500));
      else if (step.wait) await sleep(step.wait);
    }
    if (frame.js) await evaluate(frame.js);
    await sleep(frame.waitMs ?? 1500);
    let clip;
    if (frame.clip) {
      // the element's own edge off - its border, rounding and shadow, and those of every element inside it
      // touching its edges (a card filling a section) - the site frames a shot itself; then the clip snapped
      // inwards to whole pixels at the clip's scale, one pixel in: a fractional rectangle took a pixel of the
      // backdrop or a neighbour's border around every shot (2026-11-13)
      const r = await evaluate(`(async () => {
        const all = [...document.querySelectorAll(${JSON.stringify(frame.clip)})];
        const e = ${frame.clipLast ? "all.pop()" : "all[0]"};
        if (!e) return null;
        const plain = (el) => { for (const [k, v] of [['border', '0'], ['border-radius', '0'], ['box-shadow', 'none'], ['outline', '0']]) el.style.setProperty(k, v, 'important'); };
        plain(e);
        const o = e.getBoundingClientRect();
        for (const d of e.querySelectorAll('*')) {
          const b = d.getBoundingClientRect();
          const near = (a, c) => Math.abs(a - c) <= 2;
          if (near(b.left, o.left) || near(b.top, o.top) || near(b.right, o.right) || near(b.bottom, o.bottom)) {
            const cs = getComputedStyle(d);
            if (parseFloat(cs.borderTopLeftRadius) || parseFloat(cs.borderTopRightRadius) || parseFloat(cs.borderBottomLeftRadius) || parseFloat(cs.borderBottomRightRadius)) d.style.setProperty('border-radius', '0', 'important');
          }
        }
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const b = e.getBoundingClientRect();
        const s = ${Number(frame.scale ?? 1)};
        const x = (Math.ceil(b.left * s) + 1) / s, y = (Math.ceil(b.top * s) + 1) / s;
        return { x, y, width: (Math.floor(b.right * s) - 1) / s - x, height: (Math.floor(b.bottom * s) - 1) / s - y };
      })()`);
      if (r) clip = { ...r, scale: frame.scale ?? 1 };
      else console.warn(`  ${frame.name}: clip ${frame.clip} not found`);
    }
    const shot = await send("Page.captureScreenshot", { format: "png", ...(clip ? { clip } : {}) });
    const png = path.join(profile, "shot.png");
    fs.writeFileSync(png, Buffer.from(shot.result.data, "base64"));
    const out = path.join(frame.dir, `${frame.name}-${theme}.webp`);
    execFileSync("convert", [png, "-quality", "86", out]);
    ws.close();
    return out;
  } finally {
    chrome.kill();
    // the browser may still write its profile for a moment - the cleanup never fails the run
    await sleep(500);
    try {
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 300 });
    } catch {
      // a temp folder left behind
    }
  }
}

try {
  for (const frame of todo)
    for (const theme of ["light", "dark"]) {
      const out = await shoot(frame, theme);
      console.log(`${path.relative(core, out)} ${Math.round(fs.statSync(out).size / 1024)} KB`);
    }
} finally {
  if (signIn) await api("/profile", { method: "PATCH", body: JSON.stringify({ language: before }) });
}
