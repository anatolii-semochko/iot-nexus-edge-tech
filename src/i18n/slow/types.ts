// The slow-processes page (/solutions/slow-processes/, the user 2026-11-03 - content-notices "Page
// Керування Повільними Процесами"): inert processes whose results show weeks later - why they go wrong,
// the camera and the AI, how the analysis is built, how a slow process is steered, what Nexus Edge brings,
// other slow processes. English is the source; uk derived; es / de - the English until translated.
import type { CostsCard, CostsSection } from "../costs/types";

// a picture of the page (src/assets/pictures/slow/<name>.png - the library's tech/slow-processes)
export type SlowPicture = "farm" | "tank" | "drone" | "timeline";

export interface SlowStory {
  picture: SlowPicture;
  side: "left" | "right";
  caption: string;
  title: string;
  text: string[];
}

export type SlowSection = Omit<CostsSection, "picture" | "columns"> & {
  picture?: SlowPicture;
  // numbered steps of a procedure
  steps?: CostsCard[];
  // groups of cards (the other slow processes)
  groups?: { title: string; items: CostsCard[] }[];
};

export interface SlowContent {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  toc: { story: string; why: string; solution: string; analysis: string; steering: string; platform: string; more: string };
  story: SlowStory[];
  sections: SlowSection[];
  cta: { title: string; lead: string; aquarium: string; pages: string };
}
