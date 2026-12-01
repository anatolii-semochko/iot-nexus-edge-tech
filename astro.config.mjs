// The site's configuration - Astro + Starlight (AGENTS.md section 2).
// The public URL comes from the environment (SITE_URL), never hardcoded.
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import searchIndex from "./scripts/search-index.mjs";
import sitemap from "@astrojs/sitemap";
import { loadEnv } from "vite";
import path from "node:path";
import { guideSidebar } from "./src/lib/guideSidebar.mjs";

// .env values for this config (Astro reads .env for the pages, not for its own config)
Object.assign(process.env, { ...loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), ""), ...process.env });

const site = process.env.SITE_URL ?? "http://localhost:4321";
// the docs' sidebar - the user guide's tree in the Nexus Edge repo (scripts/sync-docs.mjs copies its pages)
const docsSidebar = guideSidebar(path.resolve(process.env.NEXUS_EDGE_PATH ?? "../nexus-edge"));
// closed to search engines unless PUBLIC_SEARCH_INDEXING is "on" (src/lib/indexing.ts)
const searchIndexing = process.env.PUBLIC_SEARCH_INDEXING === "on";

export default defineConfig({
  site,
  integrations: [
    // Starlight owns the site's i18n (en at the root, es / de / uk prefixed)
    starlight({
      title: "Nexus Edge",
      logo: { src: "./src/assets/logo-mark.svg", alt: "Nexus Edge" },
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
        { tag: "meta", attrs: { property: "og:image", content: new URL("/og-image.png", site).href } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { name: "twitter:image", content: new URL("/og-image.png", site).href } },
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
      filter: (page) => !/^https?:\/\/[^/]+\/(uk|de|es)\/(library(\/|$)|404\/)/.test(page),
      serialize: (item) => (/^https?:\/\/[^/]+\/library(\/|$)/.test(item.url) ? { ...item, links: undefined } : item),
    }),
  ],
});
