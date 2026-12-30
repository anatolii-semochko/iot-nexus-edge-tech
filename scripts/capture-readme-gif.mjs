// The core README's animation (iot AGENTS_TO_DO.md 2026-11-10, stage 8): a scripted walk through the demo -
// the Dashboard, the navigator, the energy field, heating, the AI Assistant - as frames (~4 a second),
// signed in, in English and the light theme, then one looping GIF:
// RASBORA_PATH/docs/readme/demo-walk.gif.
//
//   node scripts/capture-readme-gif.mjs
//
// Config (.env / the environment): CAPTURE_DEMO_URL, CAPTURE_CHROME_BIN, CAPTURE_DEBUG_PORT,
// CAPTURE_DOCS_USER, CAPTURE_DOCS_PASSWORD (as capture-docs-screens.mjs - never printed), RASBORA_PATH,
// CAPTURE_CONVERT_BIN - ImageMagick's convert. The account's interface language is set to English for the
// walk and put back after. The walk follows the demo's own cards (the navigator, Office building, the
// energy field's card 16) - change `walk` below when the demo changes.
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
const convertBin = need("CAPTURE_CONVERT_BIN");
const core = path.resolve(root, process.env.RASBORA_PATH ?? process.env.NEXUS_EDGE_PATH ?? env.RASBORA_PATH ?? env.NEXUS_EDGE_PATH ?? "../nexus-edge");
const out = path.join(core, "docs/readme/demo-walk.gif");
const WIDTH = 1280;
const HEIGHT = 760;
const FRAME_MS = 80; // between shots (a shot itself takes ~150 ms more)
// the GIF: each frame 22 / 100 s (about the walk's own pace), 960 px wide, 160 colours, 2 % fuzz - ~0.8 MB
const GIF = { delay: "22", width: "960x", colors: "160", fuzz: "2%" };
const THEME_KEY = "coreui-free-react-admin-template-theme";
// the person's own theme choice - it wins over the stack's DEFAULT_THEME (as capture-docs-screens.mjs)
const THEME_CHOSEN_KEY = "rasbora.theme.chosen";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const login = await fetch(`${demoUrl}/api/auth/login`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username: need("CAPTURE_DOCS_USER"), password: need("CAPTURE_DOCS_PASSWORD") }),
});
if (!login.ok) throw new Error(`sign-in failed: ${login.status}`);
const cookie = login.headers.getSetCookie().map((c) => c.split(";")[0]).find((c) => c.startsWith("rasbora_session="));
const api = (p, init = {}) => fetch(`${demoUrl}/api${p}`, { ...init, headers: { "Content-Type": "application/json", Cookie: cookie, ...init.headers } });
const before = (await (await api("/profile")).json()).language ?? null;
await api("/profile", { method: "PATCH", body: JSON.stringify({ language: "en" }) });

const frames = fs.mkdtempSync(path.join(os.tmpdir(), "ne-readme-gif-"));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "ne-readme-gif-profile-"));
const chrome = spawn(chromeBin, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--window-size=${WIDTH},${HEIGHT}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
let n = 0;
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
  const js = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;
  await send("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
  const [name, value] = cookie.split("=");
  await send("Page.enable"); // without it the script below never runs - the theme stayed the stack's default
  await send("Network.enable");
  await send("Network.setCookie", { name, value, url: `${demoUrl}/`, httpOnly: true });
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `localStorage.setItem('${THEME_KEY}', 'light'); localStorage.setItem('${THEME_CHOSEN_KEY}', 'light'); localStorage.setItem('ne-lang', 'en')` });

  const shoot = async (ms) => {
    const end = Date.now() + ms;
    while (Date.now() < end) {
      const s = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(path.join(frames, `f${String(n++).padStart(4, "0")}.png`), Buffer.from(s.result.data, "base64"));
      await sleep(FRAME_MS);
    }
  };
  const go = async (hash, ms) => {
    await js(`location.hash = ${JSON.stringify(hash)}`);
    await shoot(ms);
  };
  const click = (sel, text) =>
    js(`(() => { const e = [...document.querySelectorAll(${JSON.stringify(sel)})].find((x) => x.textContent.trim().startsWith(${JSON.stringify(text)})); e && e.click(); return !!e })()`);
  const toTop = () => js(`document.querySelector('.app-scroll')?.scrollTo({ top: 0 })`);

  // the walk
  await send("Page.navigate", { url: `${demoUrl}/#/dashboard` });
  await sleep(7000);
  await shoot(2500);
  await js(`document.querySelector('.demo-navigator')?.scrollIntoView({ behavior: 'smooth', block: 'start' })`);
  await shoot(2000);
  await click(".demo-navigator .nav-link", "Office building");
  await shoot(2500);
  await toTop();
  await go("/dashboard/16", 3500);
  await js(`[...document.querySelectorAll('button.eo-block')].pop()?.scrollIntoView({ behavior: 'smooth', block: 'center' })`);
  await shoot(2000);
  await go("/dashboard", 1500);
  await click("a, .card, [role=button], button", "Heating");
  await shoot(3200);
  await go("/ai-assistant", 1500);
  await js(`(() => { const e = document.querySelector('.ai-list .list-group-item, .ai-list button:not(.btn-primary), .ai-list a'); e && e.click() })()`);
  await shoot(3500);
  await send("Browser.close").catch(() => {});
  ws.close();
} finally {
  await sleep(500);
  if (chrome.exitCode === null) chrome.kill();
  fs.rmSync(profile, { recursive: true, force: true });
  await api("/profile", { method: "PATCH", body: JSON.stringify({ language: before }) });
}

// the frames -> one GIF, only what changed between frames kept
fs.mkdirSync(path.dirname(out), { recursive: true });
execFileSync(convertBin, ["-delay", GIF.delay, "-loop", "0", path.join(frames, "f*.png"), "-resize", GIF.width, "-fuzz", GIF.fuzz, "-layers", "Optimize", "-colors", GIF.colors, out], { stdio: "inherit" });
fs.rmSync(frames, { recursive: true, force: true });
console.log(`${n} frames -> ${path.relative(root, out)} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
