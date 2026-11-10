// The Solutions page's industries (the user, 2026-11-10): what Nexus Edge brings to any industry, then the
// industries by the market's demand - the problem, what the platform does that is out of the ordinary, the
// links to the site's other pages - each with its picture (a placeholder with the picture's brief until the
// evening's renders). A link `to`: a site path, or `demo:<target>` (lib/demo.ts DEMO_TARGETS).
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
  // the picture to be rendered (the placeholder shows it)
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
  imagePending: string;
  items: IndIndustry[];
  sourcesTitle: string;
}
