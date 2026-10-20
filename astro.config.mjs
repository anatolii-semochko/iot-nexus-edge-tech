// The site's configuration - Astro + Starlight (AGENTS.md section 2).
// The public URL comes from the environment (SITE_URL), never hardcoded.
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";
import { loadEnv } from "vite";

// .env values for this config (Astro reads .env for the pages, not for its own config)
Object.assign(process.env, { ...loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), ""), ...process.env });

const site = process.env.SITE_URL ?? "http://localhost:4321";

export default defineConfig({
  site,
  integrations: [
    // Starlight owns the site's i18n (en at the root, es / de / uk prefixed)
    starlight({
      title: "Nexus Edge",
      logo: { src: "./src/assets/logo-mark.svg", alt: "Nexus Edge" },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/starlight.css"],
      social: process.env.PUBLIC_CORE_REPO_URL ? [{ icon: "github", label: "GitHub", href: process.env.PUBLIC_CORE_REPO_URL }] : [],
      sidebar: [{ label: "Docs", items: [{ autogenerate: { directory: "docs" } }] }],
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        es: { label: "Español", lang: "es" },
        de: { label: "Deutsch", lang: "de" },
        uk: { label: "Українська", lang: "uk" },
      },
    }),
    sitemap({ i18n: { defaultLocale: "en", locales: { en: "en", es: "es", de: "de", uk: "uk" } } }),
  ],
});
