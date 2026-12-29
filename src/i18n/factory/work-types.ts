// The Factory's main article (/solutions/factory/, 2026-12-29, the user): how a shop's work is shared between people, the
// system and the AI. Texts - work-<lang>.ts, the view - components/FactoryWork.astro.
export interface WCard {
  title: string;
  text: string;
}

export interface FactoryWork {
  toc: { split: string; people: string; relay: string; call: string; stop: string; details: string };
  // the demo is a simulation (the hero's note and the live section's)
  demo: { short: string; title: string; text: string };
  // what the demo's shop shows, step by step (2026-12-29); `at` - the zone's number on the plan
  walk: { title: string; lead: string; steps: { at: number; who: "person" | "system" | "both"; title: string; text: string }[]; behind: string; reading: string };
  split: { eyebrow: string; title: string; text: string[]; alt: string; questions: WCard[]; head: [string, string]; system: string[]; person: string[]; note: string };
  team: { eyebrow: string; title: string; text: string[]; alt: string; cards: { title: string; text: string; points: string[] }[]; note: string; more: string };
  relay: { eyebrow: string; title: string; text: string[]; alt: string; who: { person: string; system: string }; head: string[]; rows: { who: "person" | "system"; step: string; done: string; other: string }[]; waitTitle: string; wait: WCard[] };
  call: { eyebrow: string; title: string; text: string[]; alt: string; parts: WCard[]; badTitle: string; bad: string; goodTitle: string; good: string; note: string };
  stop: { eyebrow: string; title: string; text: string[]; alt: string; points: string[]; safety: string };
  details: { eyebrow: string; title: string; lead: string; cards: WCard[]; more: string };
}
