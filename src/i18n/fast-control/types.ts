// Faster than the tick (/processes/fast-control/, 2027-01-02, the user): when a second is not enough - a process woken by an event, a loop in
// the node, in a PLC or in a service of its own; how such a service is built, what to mind. The facts - the demo's oven (demo/openplc/
// oven_control.st, a 100 ms task behind Modbus TCP), Rasbora AGENTS.md sections 80 and "The tick", the measurements - data/fast-control.ts.
export interface Card {
  title: string;
  text: string;
}
export interface FastContent {
  seoTitle: string;
  description: string;
  parent: string;
  hero: { title: string; lead: string; facts: string[]; demo: string; alt: string };
  need: { eyebrow: string; title: string; lead: string; cols: [string, string, string]; rows: [string, string, string][]; note: string };
  event: { eyebrow: string; title: string; lead: string; points: string[]; code: string; note: string };
  places: { eyebrow: string; title: string; lead: string; when: string; items: (Card & { when: string; now: string; alt: string })[] };
  service: {
    eyebrow: string;
    title: string;
    lead: string;
    scheme: { alt: string; computer: string; slow: string; slowSub: string; fast: string; fastSub: string; machine: string; machineSub: string; down: string; up: string; loop: string };
    steps: Card[];
    table: { title: string; cols: [string, string, string]; rows: [string, string, string][]; note: string };
    code: string;
  };
  device: { title: string; text: string[]; more: string };
  mind: { eyebrow: string; title: string; lineAlt: string; stopAlt: string; items: Card[] };
  computer: { eyebrow: string; title: string; lead: string; cols: [string, string, string, string]; loop: string; note: string };
  limits: { eyebrow: string; title: string; items: Card[] };
  read: string;
  links: { controller: string; modbus: string; docs: string; code: string };
  sources: string;
}
