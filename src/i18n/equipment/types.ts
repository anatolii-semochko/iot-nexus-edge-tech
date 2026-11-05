// The "A system for your equipment" page (/your-equipment/): modernising old machines, upgrading working
// ones, adapting, uniting scattered systems, building from scratch. English is the source.
import type { CapStatus } from "../capabilities/types";

export interface EquipmentContent {
  title: string;
  description: string;
  eyebrow: string;
  slogan: string;
  lead: string;
  status: Record<CapStatus, string>;
  kinds: { eyebrow: string; title: string; cards: { tag: string; title: string; text: string }[] };
  choice: {
    eyebrow: string;
    title: string;
    lead: string;
    head: { what: string; buy: string; ours: string };
    rows: { what: string; buy: string; ours: string }[];
  };
  example: {
    eyebrow: string;
    title: string;
    lead: string;
    head: { part: string; price: string };
    rows: { part: string; price: string }[];
    total: { part: string; price: string };
    compare: string;
    note: string;
  };
  machines: { eyebrow: string; title: string; chips: string[] };
  how: {
    eyebrow: string;
    title: string;
    lead: string;
    chain: { title: string; text: string }[];
    gets: { status: CapStatus; text: string }[];
  };
  project: { eyebrow: string; title: string; steps: { title: string; text: string }[]; power: string };
  proof: { eyebrow: string; title: string; cards: { title: string; text: string; to: string }[] };
  cta: { title: string; lead: string; contact: string; linkedin: string; author: string };
  alt: string;
}
