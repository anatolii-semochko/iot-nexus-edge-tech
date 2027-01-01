// The Solutions page (rebuilt 2026-12-31, the user: the most valuable solutions first, one block for each, the aquarium
// once). Its figures, the shop's words and the calculators come from the home page's texts (ui.ts home, home-blocks.ts),
// the other industries from i18n/industries.
export interface SolutionCard {
  title: string;
  text: string;
}
export interface SolutionsContent {
  seoTitle: string;
  title: string;
  lead: string;
  // the picture tiles of the hero, in the page's order: energy, factory, equipment, farm, aquarium
  tiles: [string, string, string, string, string];
  energy: { eyebrow: string; title: string; text: string; points: [string, string, string]; more: string; cards: [SolutionCard, SolutionCard] };
  factory: { eyebrow: string };
  equipment: { eyebrow: string; title: string; text: string[]; figure: string; figureNote: string; cards: [SolutionCard, SolutionCard, SolutionCard]; more: string };
  farm: { eyebrow: string; title: string; text: string; cards: [SolutionCard, SolutionCard, SolutionCard, SolutionCard]; note: string; more: string; slow: string };
  aquarium: { eyebrow: string; title: string; text: string; cards: [SolutionCard, SolutionCard, SolutionCard, SolutionCard]; links: [string, string, string]; makers: string };
  calcs: { eyebrow: string; title: string; lead: string; co2: SolutionCard };
  industries: { eyebrow: string; title: string; lead: string; own: SolutionCard & { points: string[]; link: string } };
  base: { eyebrow: string; title: string; lead: string; aiTitle: string; note: string };
}
