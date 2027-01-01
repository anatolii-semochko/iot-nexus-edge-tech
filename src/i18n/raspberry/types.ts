// The Raspberry Pi page's own texts (/hardware/raspberry-pi/, views/RaspberryPi.astro, 2027-01-01). Its figures, interfaces,
// stages and datasheets - i18n/hardware/<lang>.ts "raspberry-pi".
export interface RaspberryText {
  eyebrow: string;
  title: string;
  lead: string;
  heroAlt: string;
  install: string;
  demo: string;
  facts: { title: string; text: string }[];
  split: { eyebrow: string; title: string; lead: string; alt: string; computer: { title: string; points: string[] }; node: { title: string; points: string[] }; more: string; guard: string };
  // the order - VARIANT_PICS in the view
  choose: { eyebrow: string; title: string; lead: string; cards: { title: string; where: string; text: string; alt: string }[]; note: string };
  unit: { title: string; text: string; alt: string; go: string };
  grow: { eyebrow: string; title: string; lead: string; alt: string; when: string; points: string[]; more: string };
  care: { eyebrow: string; title: string; lead: string; cards: { title: string; text: string; alt: string }[] };
  story: { title: string; text: string };
  details: { eyebrow: string; title: string; interfaces: string };
  sources: string;
}
