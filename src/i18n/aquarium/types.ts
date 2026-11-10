// The aquarium page and its direction pages (/solutions/aquarium/, the user 2026-11-01):
// a showcase for aquarium-equipment makers - what the system provides and develops, no
// Live / Partly / Planned statuses. The light article itself stays in ui.ts
// (solutions.aquarium.story / chart / how) - one text for both pages.

export interface SiestaChartLabels {
  title: string;
  total: string;
  plant: string;
  active: string;
  dip: string;
  spectra: Record<string, string>;
}

export interface AqCard {
  title: string;
  text: string;
}

// a screenshot of the demo's popups (the guide's set, /docs-screens/<name>-light.webp)
export interface AqShot {
  name: string;
  caption: string;
}

export interface AqSection {
  title: string;
  text?: string[];
  points?: string[];
  // numbered steps of a procedure
  steps?: string[];
  shot?: AqShot;
  // more screenshots under the first (an editor's forms opened, 2026-11-10)
  shots?: AqShot[];
  // a picture of the site's own (an article's chart): "siesta" - components/SiestaChart.astro
  chart?: "siesta";
  // links under the section - another aquarium page (`page`: its slug) or a site path (`to`)
  links?: { label: string; page?: string; to?: string }[];
}

// a page's group in the lists: a service of the tank, a calibration, a setup guide, an article
export type AqGroup = "service" | "calibration" | "guide" | "article";

export interface AqDirection {
  slug: string;
  group?: AqGroup;
  title: string;
  // the card on the main page
  short: string;
  lead: string;
  sections: AqSection[];
  // the user guide's page for it, when there is one
  docs?: string;
}

export interface AqContent {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  toc: { automation: string; light: string; autonomy: string; directions: string; partners: string };
  automation: {
    eyebrow: string;
    title: string;
    lead: string;
    modules: AqCard[];
    functionsTitle: string;
    functions: string[];
    aiTitle: string;
    aiLead: string;
    ai: AqCard[];
    archTitle: string;
    arch: string[];
  };
  light: { eyebrow: string; title: string; lead: string; moreTitle: string; more: string[] };
  autonomy: { eyebrow: string; title: string; lead: string; items: AqCard[]; ownerTitle: string; owner: string[] };
  directions: { eyebrow: string; title: string; lead: string; back: string; others: string; guide: string };
  calibration: { eyebrow: string; title: string; lead: string };
  guides: { eyebrow: string; title: string; lead: string };
  articles: { eyebrow: string; title: string; lead: string; siestaChart: SiestaChartLabels };
  groups: Record<AqGroup, string>;
  list: AqDirection[];
  partners: { eyebrow: string; title: string; lead: string; offers: AqCard[]; closing: string; contact: string; demo: string };
}

// The second round (2026-11-01): the calibration pages, the light setup guide, the processes with
// the demo's popups - merged into AqContent by index.ts (`extra` - sections added to a page by slug).
export interface AqMore {
  calibration: AqContent["calibration"];
  guides: AqContent["guides"];
  articles: AqContent["articles"];
  groups: AqContent["groups"];
  pages: AqDirection[];
  extra: Record<string, AqSection[]>;
}
