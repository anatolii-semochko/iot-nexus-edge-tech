// Content collections (AGENTS.md section 3) - the docs for now; features,
// solutions and screenshots collections come with the site's skeleton.
import { defineCollection } from "astro:content";
import { docsLoader, i18nLoader } from "@astrojs/starlight/loaders";
import { docsSchema, i18nSchema } from "@astrojs/starlight/schema";

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Starlight's UI strings it lacks for a language (src/content/i18n/: the search results in uk and de)
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
