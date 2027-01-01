// The Solutions page's other industries (the user, 2026-11-10; since 2026-12-31 only those without a block of their own
// there): the problem, what the platform does, the links to the site's other pages - each with its picture
// (images/industries, the alt - its brief). A link `to`: a site path, or `demo:<target>` (lib/demo.ts DEMO_TARGETS).
export interface IndLink {
  label: string;
  to: string;
}

export interface IndIndustry {
  title: string;
  problem: string;
  does: string[];
  links: IndLink[];
  // what the picture shows (its alt text)
  image: string;
}

export interface IndustriesContent {
  problem: string;
  does: string;
  items: IndIndustry[];
  sourcesTitle: string;
}
