// The Platform page's story (the user, 2026-11-11): the way a value travels, then the six layers in the
// order and numbering of the home page's layers (01 the field ... 06 people and the AI), each with its
// explanation, points, a picture and the links to its detail; how it runs on site; the sources.
// A link `to`: a site path ("/integrations/#ai"), an anchor on this page ("#node") or the docs.
export interface PfLink {
  label: string;
  to: string;
}

export interface PfStep {
  title: string;
  text: string;
  to: string;
}

export interface PfSection {
  id: string; // the anchor - the home page's layer cards lead here
  eyebrow: string;
  title: string;
  text: string;
  details: string[]; // under "More detail", folded
  points: string[];
  // the docs' screenshot (/docs-screens/<shot>-<theme>.webp) or "stack" - the on-site diagram
  visual: string;
  alt: string;
  // a 3D picture over the screenshot (src/assets/platform/plat-<name>.webp, 2026-11-12)
  picture?: PfPicture;
  links: PfLink[];
}

export interface PfPicture {
  name: string;
  alt: string;
}

// a chip under a part: a word, or a link to where it is told in full
export type PfChip = string | PfLink;

// layer 01's other half (2026-12-29, the user): the devices a node or a bus carries, told as the node is
export interface PfDevices {
  eyebrow: string;
  title: string;
  lead: string;
  parts: { id: string; title: string; text: string; built: PfChip[]; alt: string }[];
  twin: { text: string; label: string; to: string };
}

export interface PlatformContent {
  title: string; // the h1; the page's name (ui.ts platform.title) stands over it
  lead: string;
  diagramTitle: string;
  diagramLead: string;
  steps: PfStep[]; // the six layers, 01-06; the journey's steps go by the same six
  journey: { title: string; lead: string; picture: PfPicture; steps: string[] };
  devices: PfDevices;
  // the node in short: a line under each of the first four parts of ui.ts platform.node (told in full on /hardware/#node)
  node: { lead: string; parts: string[]; more: string };
  more: string;
  sections: PfSection[];
  // the stack box's outside lines: a label and its items, each to its page (`to` - without the locale) or plain
  stackBox: { title: string; site: string; groups: { title: string; items: string[] }[]; outside: SbLine; people: SbLine[] };
  sourcesTitle: string;
}

export interface SbLine {
  label: string;
  items: { text: string; to?: string }[];
}
