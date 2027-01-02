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

import type { DemoTargetKey } from "../../lib/demo";

// A picture of the site's own (the user's schemes, the library's illustrations):
// src/assets/pictures/aquarium/<pic>.png. "side" - a tall picture beside the section's text,
// "full" - a detailed scheme across the card, above the text.
export interface AqFigure {
  pic: string;
  alt: string;
  caption?: string;
  // "beside" - a landscape picture next to the text, the sides in turn (2027-01-02)
  layout: "side" | "full" | "beside";
  // the scheme's numbers to list under it - their names from AqContent.equipment
  legend?: number[];
  // a picture with its own numbering (not the tank's scheme - the CO2 station's, 2026-12-12): the numbers with
  // their names, each leading to a section of the same page (`to` - the section's anchor, its English title's slug)
  items?: { n: number; label: string; to?: string }[];
}

// A calculator still to come - a placeholder box with what it will compute
export interface AqStub {
  title: string;
  text: string;
  // the box's label when it is not a calculator (an article in preparation)
  label?: string;
}

// a titled block inside a section (2026-12-27: a protection's levels, a procedure's advantages and steps)
export interface AqPart {
  title: string;
  // a picture over the title (pictures.ts PART_PICS)
  pic?: string;
  text?: string[];
  steps?: string[];
  points?: string[];
  // `page` - a page's slug, or "slug#anchor"
  link?: { label: string; page: string };
}

export interface AqSection {
  title: string;
  // the whole section is one link to another aquarium page (its slug, or "slug#anchor") - no links inside then
  page?: string;
  parts?: AqPart[];
  // the parts as cards in two columns: "numbered" - the system page's principles, "plain" - the types of tanks and
  // the owner's goals (2026-12-30)
  partsGrid?: "numbered" | "plain";
  // a comparison table: what each type of tank needs. A cell - an index of `levels` (0 - not needed)
  matrix?: { caption: string; levels: [string, string, string]; head: string[]; rows: { label: string; cells: number[] }[]; note?: string };
  figure?: AqFigure;
  stub?: AqStub;
  text?: string[];
  points?: string[];
  // numbered steps of a procedure
  steps?: string[];
  shot?: AqShot;
  // more screenshots under the first (an editor's forms opened, 2026-11-10)
  shots?: AqShot[];
  // a picture of the site's own (an article's chart): "siesta" - components/SiestaChart.astro, "co2-volume" -
  // components/Co2VolumeChart.astro (the CO2 station's generator before the reaction)
  chart?: "siesta" | "co2-volume";
  // an interactive calculator: "co2-station" - components/Co2StationCalc.astro; "pipe" / "bio" / "pump" -
  // components/AqCalc.astro (the pipe size, the biofilter, the pump)
  calc?: "co2-station" | "pipe" | "bio" | "pump";
  // a warning box (pressure, gas - what can hurt): its title and points
  warning?: { title: string; points: string[] };
  // photos of the site's own in a row under the section (the light node's prototype, 2026-12-12): the caption, the
  // pictures (src/assets/pictures/aquarium/<pic>.png - cut out, transparent)
  gallery?: { caption: string; pics: { pic: string; alt: string }[] };
  // links into the live demo - a tank that shows what the section is about (lib/demo.ts targets)
  demo?: { label: string; target: DemoTargetKey }[];
  // links as cards with a thumbnail (the system page's "where each part is explained" - the user, 2026-12-10:
  // plain links were easy to miss); pic - src/assets/pictures/aquarium/<pic>.png
  // `page` - a page's slug, or "slug#anchor" (a section of it - the page's scheme, 2026-12-12)
  // `text` - a line under the label, what is worth reading there (2026-12-27)
  cards?: { label: string; text?: string; page: string; pic: string }[];
  // links under the section - another aquarium page (`page`: its slug, or "slug#anchor") or a site path (`to`)
  links?: { label: string; page?: string; to?: string }[];
}

// a page's group in the lists: a service of the tank, a calibration, a setup guide, an article
export type AqGroup = "service" | "calibration" | "guide" | "article";

export interface AqDirection {
  slug: string;
  group?: AqGroup;
  title: string;
  // the browser tab's and the search results' title when the page's own is too long for them (taken as is,
  // " - Rasbora" added; keep it with that under 65 characters)
  seoTitle?: string;
  // the card on the main page
  short: string;
  lead: string;
  // the picture beside the title (pictures.ts HERO_PICS)
  hero?: { pic: string; alt: string };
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
  // the light's section (2026-12-13, the user - the innovation in front): three theses, the Wh-a-day article's card
  light: { eyebrow: string; title: string; lead: string; moreTitle: string; more: string[]; theses: (AqCard & { links: string[] })[]; storyShort: string; articlesMore: string };
  autonomy: { eyebrow: string; title: string; lead: string; items: AqCard[]; ownerTitle: string; owner: string[] };
  // prev / next - the build articles' pager (2026-12-13)
  directions: { eyebrow: string; title: string; lead: string; back: string; others: string; guide: string; prev: string; next: string };
  calibration: { eyebrow: string; title: string; lead: string };
  guides: { eyebrow: string; title: string; lead: string };
  articles: { eyebrow: string; title: string; lead: string; siestaChart: SiestaChartLabels };
  groups: Record<AqGroup, string>;
  list: AqDirection[];
  // the equipment scheme's numbered positions (aquarium-equipment.png) - the figures' legends
  equipment: Record<number, string>;
  // the label of a calculator still to come
  stubLabel: string;
  // the hero's link to the equipment overview (the system page)
  systemLabel: string;
  // the equipment makers' own page (/solutions/aquarium/for-makers/, 2026-12-13): `why` - the new idea behind it,
  // `line` / `lineLink` - the one line other pages lead there with
  // seoTitle - the head's title (the page's heading is longer than a search result shows)
  // the equipment makers' page (its texts - ./makers): its head and the links to it
  partners: { seoTitle: string; eyebrow: string; line: string; lineLink: string; description: string };
}

// The second round (2026-11-01): the calibration pages, the light setup guide, the processes with
// the demo's popups - merged into AqContent by index.ts (`extra` - sections added to a page by slug).
export interface AqMore {
  calibration: AqContent["calibration"];
  guides: AqContent["guides"];
  articles: AqContent["articles"];
  groups: AqContent["groups"];
  pages: AqDirection[];
  equipment: AqContent["equipment"];
  stubLabel: string;
  systemLabel: string;
  extra: Record<string, AqSection[]>;
}
