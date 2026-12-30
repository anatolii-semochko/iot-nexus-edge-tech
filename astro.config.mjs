// The site's configuration - Astro + Starlight (AGENTS.md section 2).
// The public URL comes from the environment (SITE_URL), never hardcoded.
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import searchIndex from "./scripts/search-index.mjs";
import sitemap from "@astrojs/sitemap";
import { loadEnv } from "vite";
import path from "node:path";
import { guideSidebar } from "./src/lib/guideSidebar.mjs";
import { writtenIn } from "./src/i18n/coverage.mjs";
import { OG_IMAGE_PATH } from "./src/lib/ogImage.mjs";
import { execFileSync } from "node:child_process";
import fs from "node:fs";

// .env values for this config (Astro reads .env for the pages, not for its own config)
Object.assign(process.env, { ...loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), ""), ...process.env });

const site = process.env.SITE_URL ?? "http://localhost:4321";
// the docs' sidebar - the user guide's tree in the Rasbora repo (scripts/sync-docs.mjs copies its pages)
const docsSidebar = guideSidebar(path.resolve(process.env.RASBORA_PATH ?? process.env.NEXUS_EDGE_PATH ?? "../nexus-edge"));
// closed to search engines unless PUBLIC_SEARCH_INDEXING is "on" (src/lib/indexing.ts)
const searchIndexing = process.env.PUBLIC_SEARCH_INDEXING === "on";

// the sitemap's lastmod (2026-12-01, SEO): a guide page's date - its source file's last commit in the Rasbora
// repo (a language without its own file - the English one's); the site's own pages get none (one date for all would
// be untrue, and the search engines then ignore lastmod everywhere). No git (or not a checkout) - no dates.
const corePath = path.resolve(process.env.RASBORA_PATH ?? process.env.NEXUS_EDGE_PATH ?? "../nexus-edge");
const guideDir = path.join(corePath, "docs", "guide");
// the dates may come ready-made (GUIDE_LASTMOD_FILE - a JSON {path in the repo: date}, written by the server's
// deploy on the host - its build container runs without git)
const readyDates = (() => {
  try {
    return process.env.GUIDE_LASTMOD_FILE ? JSON.parse(fs.readFileSync(process.env.GUIDE_LASTMOD_FILE, "utf8")) : null;
  } catch {
    return null;
  }
})();
const commitDate = (file) => {
  if (readyDates) return readyDates[path.relative(corePath, file)] ?? null;
  try {
    const out = execFileSync("git", ["-C", corePath, "log", "-1", "--format=%cI", "--", path.relative(corePath, file)], { encoding: "utf8" }).trim();
    return out || null;
  } catch {
    return null;
  }
};
const guideLastmod = (url) => {
  const m = new URL(url).pathname.match(/^\/(?:(uk|de|es)\/)?docs(?:\/(.*?))?\/?$/);
  if (!m) return null;
  const rel = m[2] ?? "";
  const candidates = (lang) => {
    const base = lang ? path.join(guideDir, lang) : guideDir;
    return rel ? [path.join(base, `${rel}.md`), path.join(base, rel, "index.md")] : [path.join(base, "index.md")];
  };
  const file = [...candidates(m[1]), ...candidates(null)].find((f) => fs.existsSync(f));
  return file ? commitDate(file) : null;
};

export default defineConfig({
  site,
  // the build's folder: dist by default; the server's deploy builds into another one (SITE_OUT_DIR) and then
  // syncs it into dist, which Caddy serves - no page missing while the site builds (2026-12-22)
  outDir: process.env.SITE_OUT_DIR || "./dist",
  // pages moved in the user guide - the old addresses (bookmarks, search engines) land on the new ones
  // (2026-12-17: Live Events became the Communication page's Events tab, under Devices)
  redirects: Object.fromEntries(
    ["", "/uk", "/de", "/es"].map((p) => [`${p}/docs/platform/logs/live-events/`, `${p}/docs/platform/devices/communication/`]),
  ),
  integrations: [
    // Starlight owns the site's i18n (en at the root, es / de / uk prefixed)
    starlight({
      title: "Rasbora",
      logo: { src: "./src/assets/logo-mark.svg", alt: "Rasbora" },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/starlight.css"],
      // the docs search - the site's own in the header (components/SiteSearch.astro), not Pagefind
      pagefind: false,
      // the docs page's head: breadcrumbs, the title, the section's pages (src/components/docs/)
      components: {
        PageTitle: "./src/components/docs/DocsPageTitle.astro",
        // the page's base JSON-LD after Starlight's own head tags (lib/jsonld.ts)
        Head: "./src/components/docs/DocsHead.astro",
        // the site's own dark header in the docs too (components/Header.astro)
        Header: "./src/components/docs/DocsHeader.astro",
        MobileMenuFooter: "./src/components/docs/DocsMobileMenuFooter.astro",
        // the search and the theme, moved from the header
        Sidebar: "./src/components/docs/DocsSidebar.astro",
        // "On this page" on a phone: only its button opens it, a filter beside it
        MobileTableOfContents: "./src/components/docs/DocsMobileToc.astro",
        // "On this page" on a desktop - the same find box over it
        TableOfContents: "./src/components/docs/DocsToc.astro",
      },
      // the link preview (og:image) and the icons the site's own pages have too (layouts/Site.astro)
      head: [
        { tag: "link", attrs: { rel: "icon", href: "/favicon.ico", sizes: "48x48" } },
        { tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
        { tag: "meta", attrs: { property: "og:image", content: new URL(OG_IMAGE_PATH, site).href } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { name: "twitter:image", content: new URL(OG_IMAGE_PATH, site).href } },
        ...(searchIndexing ? [] : [{ tag: "meta", attrs: { name: "robots", content: "noindex, nofollow" } }]),
      ],
      social: process.env.PUBLIC_CORE_REPO_URL ? [{ icon: "github", label: "GitHub", href: process.env.PUBLIC_CORE_REPO_URL }] : [],
      sidebar: [docsSidebar ?? { label: "Docs", items: [{ autogenerate: { directory: "docs" } }] }],
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        es: { label: "Español", lang: "es" },
        de: { label: "Deutsch", lang: "de" },
        uk: { label: "Українська", lang: "uk" },
      },
    }),
    // the site search's index per language after the build (components/SiteSearch.astro)
    searchIndex(),
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", es: "es", de: "de", uk: "uk" } },
      // the Library's language versions are not indexed (src/i18n/config.ts ENGLISH_ONLY): out of the sitemap, and
      // its English pages without language alternates
      // the language versions' 404 and the versions a page is not written in (i18n/coverage.mjs) left out
      filter: (page) => {
        const m = new URL(page).pathname.match(/^\/(uk|de|es)(\/.*)$/);
        if (!m) return true;
        if (m[2].startsWith("/404/")) return false;
        const written = writtenIn(m[2]);
        return !written || written.includes(m[1]);
      },
      serialize: (item) => {
        const out = /^https?:\/\/[^/]+\/library(\/|$)/.test(item.url) ? { ...item, links: undefined } : item;
        const lastmod = guideLastmod(item.url);
        return lastmod ? { ...out, lastmod } : out;
      },
    }),
  ],
});
