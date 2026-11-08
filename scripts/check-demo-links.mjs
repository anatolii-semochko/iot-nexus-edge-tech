#!/usr/bin/env node
// Do the site's links into the demo still work? (the user, 2026-11-03 - the demo's configuration may move
// a page.) Every distinct demo link in the built site (dist/, `npm run build` first) is opened in a fresh
// browser as a visitor - no session, the demo's guest - and checked:
//   - it stays on the page asked for (not sent to the sign-in page or to the role's first page);
//   - the guest's role is the one asked for (the header) and the page is not "no access";
//   - the interface is in the link's language (`lang=`);
//   - the page shows what it is about (src/lib/demo.ts `expect` - checked in English links only, the
//     interface's own words are translated).
// Env (.env): PUBLIC_DEMO_URL, CAPTURE_CHROME_BIN, CAPTURE_DEBUG_PORT. Exit 1 on a broken link.
// Usage: node scripts/check-demo-links.mjs [--lang en,uk] [--limit N]
import { spawn } from "node:child_process";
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
const demoUrl = need("PUBLIC_DEMO_URL").replace(/\/$/, "");
const chromeBin = need("CAPTURE_CHROME_BIN");
const port = Number(need("CAPTURE_DEBUG_PORT"));
const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : null;
};
const langs = arg("--lang")?.split(",") ?? null;
const limit = Number(arg("--limit") ?? Infinity);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// the longest wait for a page to settle (in its role, its language, on its card)
const SETTLE_MS = 25000;

// the targets' expectations, by their path and role (src/lib/demo.ts - the one list)
const { DEMO_TARGETS } = await import(path.join(root, "src/lib/demo.ts"));
const expectOf = (hashPath, account) =>
  Object.values(DEMO_TARGETS).find((t) => t.path === hashPath && t.account === account)?.expect ?? null;

// every distinct demo link in the built site
const dist = path.join(root, "dist");
if (!fs.existsSync(dist)) throw new Error("no dist/ - npm run build first");
const htmls = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) htmls.push(p);
  }
};
walk(dist);
const esc = demoUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const hrefRe = new RegExp(`href="(${esc}[^"]*)"`, "g");
const links = new Map(); // href -> the first page it was found on
for (const f of htmls) {
  for (const m of fs.readFileSync(f, "utf8").matchAll(hrefRe)) {
    const href = m[1].replace(/&amp;/g, "&");
    if (!links.has(href)) links.set(href, path.relative(dist, f));
  }
}
const todo = [...links].filter(([href]) => {
  const lang = new URL(href).searchParams.get("lang");
  return !langs || langs.includes(lang);
});
console.log(`check-demo-links: ${todo.length} distinct link(s) of ${links.size} in ${htmls.length} page(s)`);

async function check(href) {
  const url = new URL(href);
  const account = url.searchParams.get("account");
  const lang = url.searchParams.get("lang");
  const hashPath = (url.hash.replace(/^#/, "").split("?")[0] || "/").replace(/\/$/, "") || "/";
  // with its query - a card by its titles' path (`/dashboard?at=...`)
  const hashFull = decodeURI(url.hash.replace(/^#/, "")) || "/";
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "ne-demo-link-"));
  const chrome = spawn(chromeBin, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${port}`, "--window-size=1440,900", `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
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
    await send("Page.enable");
    await send("Page.navigate", { url: href });
    // until the page settles - in the role (a guest's header), in the language, on a card (a title's path
    // resolved) - up to SETTLE_MS: a far server is slower than a local demo (a fixed 7 s wait failed ~10 %
    // of the server's links at random)
    const read = async () =>
      JSON.parse(
        (
          await send("Runtime.evaluate", {
            returnByValue: true,
            expression: `JSON.stringify({ hash: location.hash, lang: document.documentElement.lang, header: document.querySelector('.header, header')?.innerText ?? '', body: document.body.innerText })`,
          })
        ).result.result.value,
      );
    const settled = (p) =>
      (!account || /Guest/.test(p.header)) &&
      (!lang || p.lang === lang) &&
      !(hashFull.startsWith("/dashboard?at=") && /[?&]at=/.test(p.hash));
    let page;
    for (const started = Date.now(); ; ) {
      await sleep(1000);
      page = await read();
      if ((Date.now() - started > 5000 && settled(page)) || Date.now() - started > SETTLE_MS) break;
    }
    ws.close();
    const problems = [];
    const at = (page.hash.replace(/^#/, "").split("?")[0] || "/").replace(/\/$/, "") || "/";
    if (at === "/login") problems.push("sent to the sign-in page");
    // a card by its titles' path (`/dashboard?at=...`) lands on that card's own id
    else if (hashFull.startsWith("/dashboard?at=") ? !/^\/dashboard\/\d+$/.test(at) : at !== hashPath && !(hashPath === "/" && at.startsWith("/dashboard")))
      problems.push(`landed on ${at}, not ${hashPath}`);
    if (/don't have access|not found/i.test(page.body)) problems.push("no access / not found");
    if (account && !/Guest/.test(page.header)) problems.push("not in a guest role");
    if (lang && page.lang !== lang) problems.push(`in ${page.lang}, not ${lang}`);
    const expect = expectOf(hashFull, account) ?? expectOf(hashPath, account);
    if (expect && lang === "en" && !page.body.includes(expect)) problems.push(`"${expect}" not shown`);
    return problems;
  } finally {
    chrome.kill();
    await sleep(400);
    try {
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 300 });
    } catch {
      // a temp folder left behind
    }
  }
}

let broken = 0;
for (const [href, from] of todo.slice(0, limit)) {
  const problems = await check(href);
  if (problems.length) broken++;
  console.log(`${problems.length ? "BROKEN" : "ok    "} ${href.slice(demoUrl.length)}  (${from})${problems.length ? ` - ${problems.join("; ")}` : ""}`);
}
console.log(broken ? `check-demo-links: ${broken} broken` : "check-demo-links: all work");
process.exit(broken ? 1 : 0);
