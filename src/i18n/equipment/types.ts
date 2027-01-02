// The "A system for your equipment" page (/your-equipment/): modernising old machines, upgrading working
// ones, adapting, uniting scattered systems, building from scratch. English is the source.
import type { CapStatus } from "../capabilities/types";

export interface EquipmentContent {
  title: string;
  description: string;
  eyebrow: string;
  slogan: string;
  lead: string;
  // the title block's buttons: to the estimates, to the choice
  toExamples: string;
  toChoice: string;
  status: Record<CapStatus, string>;
  // the pictures - views/Equipment.astro, in the same order
  kinds: { title: string; lead: string; cards: { tag: string; title: string; text: string }[] };
  choice: {
    title: string;
    lead: string;
    alt: string;
    head: { what: string; buy: string; ours: string };
    rows: { what: string; buy: string; ours: string }[];
  };
  // example estimates: one machine, an expensive machine, a whole set (the sources - sources.ts); a row's number is the
  // number on the picture
  examples: {
    title: string;
    lead: string;
    head: { part: string; price: string };
    note: string;
    items: {
      title: string;
      lead: string;
      alt: string;
      rows: { part: string; price: string }[];
      total: { part: string; price: string };
      // what a new one costs, beside the parts' total
      fresh: { part: string; price: string; note: string };
    }[];
  };
  // the names - in the order of the pictures in views/Equipment.astro
  machines: { title: string; lead: string; names: string[] };
  how: {
    title: string;
    lead: string;
    alt: string;
    chain: { title: string; text: string }[];
    gets: { title: string; items: { status: CapStatus; text: string }[] };
  };
  project: { title: string; alt: string; steps: { title: string; text: string }[]; power: string };
  proof: { title: string; cards: { title: string; text: string; to: string }[] };
  cta: { title: string; lead: string; contact: string; linkedin: string; author: string };
  alt: string;
}
