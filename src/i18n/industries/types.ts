// The Solutions page's industries (the user, 2026-11-10): what Nexus Edge brings to any industry, then the
// industries by the market's demand - the problem, what the platform does that is out of the ordinary, the
// links to the site's other pages - each with its picture (images/industries, the alt - its brief). A link `to`: a site path, or `demo:<target>` (lib/demo.ts DEMO_TARGETS).
export interface IndLink {
  label: string;
  to: string;
}

export interface IndCapability {
  title: string;
  text: string;
  links: IndLink[];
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
  capsTitle: string;
  capsLead: string;
  caps: IndCapability[];
  listTitle: string;
  listLead: string;
  problem: string;
  does: string;
  items: IndIndustry[];
  sourcesTitle: string;
}
