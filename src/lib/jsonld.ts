// The base JSON-LD of every page (2026-12-01, the user: the structured data on every page, not only the home):
// the site (WebSite), the page (WebPage, an Article for the site's stories, a TechArticle for the guide) with its
// author and its breadcrumbs. The site's layout and the docs' head add it; a page may add its own nodes beside it
// (the home's Organization and SoftwareApplication, the author's Person).
import { OWNER, AUTHOR_PROFILES } from "./owner";

export type PageType = "WebPage" | "Article" | "TechArticle";

export interface Crumb {
  name: string;
  url: string;
}

export interface PageLd {
  site: URL;
  url: string;
  title: string;
  description: string;
  lang: string;
  type: PageType;
  // the author page's URL in this page's language
  authorUrl: string;
  // from the site's root to this page (the page itself last)
  crumbs: Crumb[];
  // the page's picture (its link preview's)
  image?: string;
}

/** The page's JSON-LD graph (one script). */
export function pageJsonLd(p: PageLd): Record<string, unknown> {
  const siteId = `${p.site.href}#website`;
  const author = { "@type": "Person", name: OWNER, url: p.authorUrl, ...(AUTHOR_PROFILES.length ? { sameAs: AUTHOR_PROFILES } : {}) };
  const page: Record<string, unknown> = {
    "@type": p.type,
    "@id": `${p.url}#page`,
    url: p.url,
    name: p.title,
    description: p.description,
    inLanguage: p.lang,
    isPartOf: { "@id": siteId },
    author,
    publisher: author,
  };
  if (p.image) page.image = p.image;
  if (p.type !== "WebPage") {
    page.headline = p.title.slice(0, 110);
    page.mainEntityOfPage = p.url;
  }
  const graph: Record<string, unknown>[] = [
    { "@type": "WebSite", "@id": siteId, url: p.site.href, name: "Nexus Edge", inLanguage: p.lang, publisher: author },
    page,
  ];
  if (p.crumbs.length > 1) {
    page.breadcrumb = { "@id": `${p.url}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${p.url}#breadcrumb`,
      itemListElement: p.crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

/** The site page's type by its path (without the locale): the stories - an Article, the rest - a WebPage. */
export const siteTypeOf = (path: string): PageType =>
  /^\/(solutions|hardware|why)\/./.test(path) ? "Article" : "WebPage";
