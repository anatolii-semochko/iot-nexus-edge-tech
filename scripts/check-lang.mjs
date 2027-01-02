// The site's texts checked by LanguageTool (iot AGENTS_TO_DO.md, long task 17, 2026-11-09): every Ukrainian and
// German string of the site's pages (src/i18n - a string the same as the English one is the English fallback,
// skipped) and of the guide (RASBORA_PATH/docs/guide/<lang>/), sent to a LOCAL LanguageTool - never an
// outside service (docker: erikvl87/languagetool on 127.0.0.1:LANGUAGETOOL_PORT). It only reports - nothing is
// changed; the report (rule by rule, the text, the suggestion) goes to the iot materials library
// (ne-development/content-notices/languagetool-report.md) and a summary to the console.
//
//   npm run check:lang [-- uk|de] [<part> ...]     only these parts (MODULES below, or a guide page's name) - the
//                                                 findings go to the console, the report stays
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer, loadEnv } from "vite";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const env = { ...loadEnv("", ROOT, ""), ...process.env };
const PORT = env.LANGUAGETOOL_PORT;
if (!PORT) throw new Error("LANGUAGETOOL_PORT is not set (.env)");
const LT = `http://127.0.0.1:${PORT}/v2/check`;
const GUIDE = path.resolve(ROOT, env.RASBORA_PATH ?? env.NEXUS_EDGE_PATH ?? "../rasbora", "docs/guide");
const REPORT = path.resolve(ROOT, "../ne-development/content-notices/languagetool-report.md");
const LANGS = process.argv.slice(2).filter((a) => ["uk", "de"].includes(a));
const langs = LANGS.length ? LANGS : ["uk", "de"];
const PARTS = process.argv.slice(2).filter((a) => !["uk", "de"].includes(a));
// LanguageTool's language codes
const CODE = { uk: "uk", de: "de-DE" };
// the site's own style, not mistakes: a plain hyphen as the dash, straight quotes / apostrophes, the
// product's words and the units
const DISABLED = [
  "DASH_RULE", "UK_DASH_RULE", "TYPOGRAFISCHE_ANFUEHRUNGSZEICHEN", "EN_QUOTES", "UK_QUOTES", "UK_APOSTROPHE",
  "WHITESPACE_RULE", "COMMA_PARENTHESIS_WHITESPACE", "DOUBLE_PUNCTUATION", "UPPERCASE_SENTENCE_START",
  "DE_CASE", "GERMAN_SPELLER_RULE",
];
// words the speller doesn't know but the site means (product names, units, terms)
const KNOWN = /^(Nexus|Rasbora|OWASP|Edge|EdgeX|MQTT|CAN|ESP32|STM32|Raspberry|Pi|Wh|kWh|kW|W|CO2|AI|ШІ|DNP|WEM|Ledger|Dashboard|Pagefind|MiniSearch|Modbus|RS-485|OPC|UA|LoRa|Zigbee|Starlight|Siesta|Demo|Day|Overcast|Rainy|Sunny|Thunderstorm|Moonlight|Sunrise|Sunset|Planted|Aquascape|Discus|Calm|Tank|Raw|Smooth|Fit|Max|Total|Wh\/D|PWM|ШІМ|GPIO|DIN|NVMe|SSD|USB|PoE|Wi-Fi|Bluetooth|BLE|OTA|JSON|API|UI|LED|UV|pH|EC|NO3|NH4|O2|COP|EER|SG-Ready|LED-|Semochko|Семочко|Анатолій)$/i;

/** Every string under an object, with its path. */
const strings = (obj, at = "", out = []) => {
  if (typeof obj === "string") out.push([at, obj]);
  else if (Array.isArray(obj)) obj.forEach((x, i) => strings(x, `${at}[${i}]`, out));
  else if (obj && typeof obj === "object") for (const [k, v] of Object.entries(obj)) strings(v, at ? `${at}.${k}` : k, out);
  return out;
};

const server = await createServer({ root: ROOT, logLevel: "error", server: { middlewareMode: true }, appType: "custom" });
const MODULES = [
  ["ui", "/src/i18n/ui.ts", "t"],
  ["data-flow", "/src/i18n/data-flow/index.ts", "dataFlow"],
  ["engineers", "/src/i18n/engineers/index.ts", "engineers"],
  ["aquarium", "/src/i18n/aquarium/index.ts", "aquarium"],
  ["hardware", "/src/i18n/hardware/index.ts", "hardware"],
  ["capabilities", "/src/i18n/capabilities/index.ts", "capabilities"],
  ["costs", "/src/i18n/costs/index.ts", "costs"],
  ["equipment", "/src/i18n/equipment/index.ts", "equipment"],
  ["integrations", "/src/i18n/integrations/index.ts", "integrations"],
  ["slow", "/src/i18n/slow/index.ts", "slow"],
  ["solutions", "/src/i18n/solutions/index.ts", "solutions"],
  ["why", "/src/i18n/why/index.ts", "why"],
  ["documents", "/src/i18n/documents.ts", "authorDocs"],
  ["hardware-hub", "/src/i18n/hardware/hub.ts", "hardwareHub"],
  ["control-unit", "/src/i18n/control-unit/index.ts", "controlUnit"],
  ["factory", "/src/i18n/factory/index.ts", "factoryPages"],
  ["aq-calcs", "/src/i18n/aquarium/calcs.ts", "calcLabels"],
  ["protocols", "/src/i18n/protocols/index.ts", "protocols"],
  ["protocols-hub", "/src/i18n/protocols/hub-extra.ts", "hubExtra"],
  ["arch-hub", "/src/i18n/architectures/hub-extra.ts", "hubExtra"],
  ["processes", "/src/i18n/processes/index.ts", "processes"],
  ["fast-control", "/src/i18n/fast-control/index.ts", "fastControl"],
  ["reliability", "/src/i18n/architectures/reliability.ts", "reliability"],
  ["architectures", "/src/i18n/architectures/index.ts", "architectures"],
  ["makers", "/src/i18n/aquarium/makers/index.ts", "makersPage"],
  ["link-blocks", "/src/i18n/link-blocks.ts", "linkBlocks"],
  ["card-alts", "/src/i18n/cardAlts.ts", "cardAlts"],
  ["seo-titles", "/src/i18n/seoTitles.ts", "seoTitles"],
  ["light-dose", "/src/i18n/aquarium/dose.ts", "lightDose"],
  ["renovators", "/src/i18n/renovators/index.ts", "renovators"],
  ["companies", "/src/i18n/companies.ts", "companies"],
  ["ai-control", "/src/i18n/ai-control/index.ts", "aiControl"],
  ["learning", "/src/i18n/learning/index.ts", "learning"],
  ["sizing", "/src/i18n/sizing/index.ts", "sizing"],
  ["factory-work", "/src/i18n/factory/index.ts", "factoryWork"],
  ["heating", "/src/i18n/heating/index.ts", "heating"],
  ["platform", "/src/i18n/platform/index.ts", "platformPage"],
  ["raspberry", "/src/i18n/raspberry/index.ts", "raspberry"],
  ["home-blocks", "/src/i18n/home-blocks.ts", "homeBlocks"],
];
const texts = Object.fromEntries(langs.map((l) => [l, []]));
for (const [name, file, fn] of MODULES) {
  const mod = await server.ssrLoadModule(file);
  const en = new Set(strings(mod[fn]("en")).map(([, s]) => s));
  for (const lang of langs) {
    for (const [at, s] of strings(mod[fn](lang))) {
      // the English fallback, a URL, a key, a lone word of the product - not this language's text
      if (en.has(s) || !/[\p{L}]{3}/u.test(s) || /^(\/|https?:|#)/.test(s) || s.length < 4) continue;
      texts[lang].push({ where: `${name}: ${at}`, text: s });
    }
  }
}
await server.close();

// the guide's pages: the prose (front matter, code, the screenshot and link marks left out) - the core's, its
// parts' (GUIDE_PARTS - the aquarium's) and the site's own (docs-overlay - the examples; 2026-12-02)
const GUIDES = [
  GUIDE,
  ...(env.GUIDE_PARTS ?? "").split(",").filter(Boolean).map((p) => path.resolve(ROOT, p)),
  path.join(ROOT, "docs-overlay"),
];
for (const lang of langs) for (const base of GUIDES) {
  const dir = path.join(base, lang);
  const walk = (d) => {
    for (const e of fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }) : []) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f);
      else if (e.name.endsWith(".md")) {
        const body = fs.readFileSync(f, "utf8").replace(/^---[\s\S]*?---/, "").replace(/```[\s\S]*?```/g, "").replace(/<!--[\s\S]*?-->/g, "");
        const paras = body
          .split(/\n\s*\n/)
          .map((p) => p.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`#>]/g, "").replace(/\s+/g, " ").trim())
          .filter((p) => /[\p{L}]{3}/u.test(p));
        for (const p of paras) texts[lang].push({ where: `guide: ${path.relative(path.dirname(base), f)}`, text: p });
      }
    }
  };
  walk(dir);
}

const check = async (lang, text) => {
  const body = new URLSearchParams({ language: CODE[lang], text, disabledRules: DISABLED.join(",") });
  const r = await fetch(LT, { method: "POST", body });
  if (!r.ok) throw new Error(`LanguageTool ${r.status}`);
  return (await r.json()).matches;
};

// the texts sent in batches (one request per ~BATCH characters, joined by blank lines) - each finding mapped
// back to its own text by its offset
const BATCH = 8000;
const found = [];
for (const lang of langs) {
  const chosen = PARTS.length ? texts[lang].filter((x) => PARTS.some((p) => x.where.startsWith(`${p}: `) || x.where.endsWith(`/${p}.md`))) : texts[lang];
  const unique = [...new Map(chosen.map((x) => [x.text, x])).values()];
  let i = 0;
  while (i < unique.length) {
    const batch = [];
    let len = 0;
    while (i < unique.length && (batch.length === 0 || len + unique[i].text.length < BATCH)) {
      batch.push({ ...unique[i], start: len });
      len += unique[i].text.length + 2;
      i++;
    }
    const joined = batch.map((x) => x.text).join("\n\n");
    for (const m of await check(lang, joined)) {
      const item = batch.findLast((x) => x.start <= m.offset);
      if (!item || m.offset + m.length > item.start + item.text.length) continue;
      const off = m.offset - item.start;
      const bad = item.text.slice(off, off + m.length);
      if (KNOWN.test(bad) || /^[A-Z0-9]{2,}$/.test(bad)) continue;
      found.push({ lang, where: item.where, rule: m.rule.id, message: m.message, bad, context: item.text.slice(Math.max(0, off - 40), off + m.length + 40), fix: m.replacements.slice(0, 3).map((x) => x.value) });
    }
  }
  console.log(`${lang}: ${unique.length} texts checked`);
}

if (PARTS.length) {
  for (const f of found) console.log(`${f.lang} ${f.rule}: ${f.bad} -> ${f.fix.join(" / ") || "?"} - ${f.where}: ${f.context.replace(/\n/g, " ")}`);
  process.exit(0);
}
const byRule = new Map();
for (const f of found) byRule.set(`${f.lang} ${f.rule}`, [...(byRule.get(`${f.lang} ${f.rule}`) ?? []), f]);
const lines = [`# LanguageTool - the site's uk / de texts`, ``, `${new Date().toISOString().slice(0, 10)}: ${found.length} findings (\`npm run check:lang\`). A report only - nothing changed.`, ``];
for (const [key, list] of [...byRule].sort((a, b) => b[1].length - a[1].length)) {
  lines.push(`## ${key} (${list.length})`, ``, list[0].message, ``);
  for (const f of list) lines.push(`- \`${f.bad}\` -> ${f.fix.map((x) => `\`${x}\``).join(" / ") || "?"} - ${f.where}  `, `  ...${f.context.replace(/\n/g, " ")}...`);
  lines.push(``);
}
fs.mkdirSync(path.dirname(REPORT), { recursive: true });
fs.writeFileSync(REPORT, lines.join("\n"));
console.log(`${found.length} findings in ${byRule.size} rules -> ${path.relative(ROOT, REPORT)}`);
for (const [key, list] of [...byRule].sort((a, b) => b[1].length - a[1].length).slice(0, 15)) console.log(`  ${list.length}\t${key}`);
