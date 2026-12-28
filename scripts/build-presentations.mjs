// The downloadable presentations: the slides (src/pages/slides/) of the running dev server printed to
// public/presentations/nexus-edge-<deck>-<lang>.pdf. Run it after a change of the makers' or the renovators' texts.
//
//   npm run presentations [-- uk en ...]      the dev server's address - PRESENTATIONS_DEV_URL (.env)
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { loadEnv } from "vite";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const env = { ...loadEnv("", ROOT, ""), ...process.env };
const need = (k) => env[k] || (() => { throw new Error(`${k} is not set (.env)`); })();
const BASE = need("PRESENTATIONS_DEV_URL").replace(/\/$/, "");
const CHROME = need("CAPTURE_CHROME_BIN");
const GS = need("PRESENTATIONS_GS_BIN");
const OUT = path.join(ROOT, "public", "presentations");
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ["en", "uk", "de", "es"];

fs.mkdirSync(OUT, { recursive: true });
const run = promisify(execFile);
async function print(lang, deck) {
  const url = `${BASE}/slides/${lang}/${deck}/`;
  // by the content, not the status: the dev server answers /slides/en/ with the page and 404 (the default language has
  // no prefix elsewhere)
  if (!(await (await fetch(url)).text()).includes('class="deck"')) throw new Error(`${url}: no slides there`);
  const file = path.join(OUT, `nexus-edge-${deck}-${lang}.pdf`);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "ne-slides-"));
  try {
    await run(CHROME, ["--headless=new", `--user-data-dir=${profile}`, "--no-first-run", "--no-pdf-header-footer", "--virtual-time-budget=20000", `--print-to-pdf=${file}`, url], { timeout: 90000 });
    // Chrome stores the pictures without loss - Ghostscript makes the file about four times smaller, the links stay
    const small = path.join(profile, "small.pdf");
    await run(GS, ["-q", "-dNOPAUSE", "-dBATCH", "-sDEVICE=pdfwrite", "-dCompatibilityLevel=1.6", "-dPDFSETTINGS=/printer", "-dDownsampleColorImages=true", "-dColorImageResolution=110", "-dColorImageDownsampleThreshold=1.2", `-sOutputFile=${small}`, file], { timeout: 60000 });
    fs.copyFileSync(small, file);
  } finally {
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
  console.log(`${path.relative(ROOT, file)} ${(fs.statSync(file).size / 1e6).toFixed(1)} MB`);
}
// two at a time - each is a browser of its own
for (const lang of langs) await Promise.all(["aquarium-makers", "machine-renovators"].map((deck) => print(lang, deck)));
