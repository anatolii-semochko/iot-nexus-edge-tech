// Re-takes the site's Nexus Edge screenshots from the demo (stage A4 -
// AGENTS.md "Tooling"): every frame in scripts/screens.json, the same
// frames each time, as an anonymous demo visitor (a fresh browser profile -
// no cookies, no cache), into src/assets/screens/<name>.png (a dark-theme
// frame - <name>-dark.png).
//
//   node scripts/capture-screens.mjs [name ...]   (no names - every frame)
//
// Config (.env): CAPTURE_DEMO_URL - the demo's UI; CAPTURE_CHROME_BIN - a
// Chrome / Chromium binary; CAPTURE_DEBUG_PORT - its DevTools port.
// A frame: { name, path, width, height, themes?: ["light" | "dark"],
// clickText?: a card / link to open first, waitMs?, js? - run before the
// shot }.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const env = Object.fromEntries(
  fs
    .readFileSync(path.join(root, ".env"), "utf8")
    .split("\n")
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]),
);
const need = (key) => {
  const v = process.env[key] ?? env[key];
  if (!v) throw new Error(`${key} is not set (.env)`);
  return v;
};
const demoUrl = need("CAPTURE_DEMO_URL").replace(/\/$/, "");
const chromeBin = need("CAPTURE_CHROME_BIN");
const port = Number(need("CAPTURE_DEBUG_PORT"));
// the NE UI's colour mode (CoreUI useColorModes, apps/ui App.jsx)
const THEME_KEY = "coreui-free-react-admin-template-theme";

const frames = JSON.parse(fs.readFileSync(path.join(root, "scripts/screens.json"), "utf8"));
const only = process.argv.slice(2);
const todo = only.length ? frames.filter((f) => only.includes(f.name)) : frames;
if (todo.length === 0) throw new Error(`no such frame: ${only.join(", ")}`);
const outDir = path.join(root, "src/assets/screens");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function withBrowser(width, height, fn) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "ne-capture-"));
  const chrome = spawn(
    chromeBin,
    ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--window-size=${width},${height}`, `--user-data-dir=${profile}`, "about:blank"],
    { stdio: "ignore" },
  );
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
    if (!target) throw new Error("the browser did not start");
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    let id = 0;
    const pending = {};
    const errors = [];
    ws.onmessage = (m) => {
      const d = JSON.parse(m.data);
      if (d.id && pending[d.id]) {
        pending[d.id](d);
        delete pending[d.id];
      }
      if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails?.exception?.description?.slice(0, 300));
    };
    const send = (method, params = {}) =>
      new Promise((r) => {
        pending[++id] = r;
        ws.send(JSON.stringify({ id, method, params }));
      });
    const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true })).result?.result?.value;
    await send("Runtime.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    try {
      return await fn({ send, evaluate, errors });
    } finally {
      // a clean shutdown - a killed Chrome's helpers keep writing to the profile
      await Promise.race([send("Browser.close"), sleep(3000)]);
      ws.close();
    }
  } finally {
    // the profile is removed once the browser has really exited
    if (chrome.exitCode === null) {
      const exited = new Promise((r) => chrome.once("exit", r));
      await Promise.race([exited, sleep(5000)]);
      if (chrome.exitCode === null) chrome.kill();
    }
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

async function capture(frame, theme) {
  return withBrowser(frame.width, frame.height, async ({ send, evaluate, errors }) => {
    // the colour mode is read at start - set it on the origin first
    await send("Page.navigate", { url: `${demoUrl}/` });
    await sleep(1500);
    await evaluate(`localStorage.setItem(${JSON.stringify(THEME_KEY)}, ${JSON.stringify(theme)})`);
    await send("Page.navigate", { url: `${demoUrl}/#${frame.path}` });
    await sleep(frame.waitMs ?? 6000);
    if (frame.clickText) {
      const clicked = await evaluate(`(() => {
        const want = ${JSON.stringify(frame.clickText)};
        // the element's own text (a badge beside it doesn't count)
        const own = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
        const el = [...document.querySelectorAll('a, button, [role="button"], .card, .card-body, span, div')]
          .find((e) => own(e) === want);
        if (!el) return false;
        (el.closest('a, button, [role="button"], .card') ?? el).click();
        return true;
      })()`);
      if (!clicked) throw new Error(`${frame.name}: "${frame.clickText}" not found`);
      await sleep(frame.waitMs ?? 6000);
    }
    if (frame.js) {
      await evaluate(frame.js);
      await sleep(1500);
    }
    const shot = await send("Page.captureScreenshot", { format: "png" });
    const file = path.join(outDir, `${frame.name}${theme === "dark" ? "-dark" : ""}.png`);
    fs.writeFileSync(file, Buffer.from(shot.result.data, "base64"));
    console.log(`${path.relative(root, file)}${errors.length ? ` - page errors: ${errors.join(" | ")}` : ""}`);
  });
}

for (const frame of todo) {
  for (const theme of frame.themes ?? ["light"]) await capture(frame, theme);
}
