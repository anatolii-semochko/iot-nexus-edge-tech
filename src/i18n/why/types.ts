// The "Why Nexus Edge" page (/why/, the user 2026-11-05 - content-notices "Титульна сторінка", step 8):
// told as an engineering document - the problem (the author's story, moved from the home page), the
// requirements, what existed and why it didn't fit, the decisions, what they gave, what is next.
// English is the source; uk, es, de derived.

export interface WhyCard {
  title: string;
  text: string;
}

export interface WhyOption {
  name: string;
  good: string;
  short: string;
}

export interface WhyResult extends WhyCard {
  // where it leads: a site path ("/solutions/...") or "demo" - the live demo
  to: string;
}

export interface WhyContent {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  toc: { problem: string; requirements: string; options: string; decisions: string; results: string; next: string };
  problem: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    needsTitle: string;
    needs: string[];
    closing: string[];
    signature: string;
    alt: string;
  };
  requirements: { eyebrow: string; title: string; lead: string; cards: WhyCard[] };
  options: { eyebrow: string; title: string; lead: string; head: { name: string; good: string; short: string }; rows: WhyOption[]; note: string };
  decisions: { eyebrow: string; title: string; lead: string; cards: WhyCard[]; alt: string };
  results: { eyebrow: string; title: string; cards: WhyResult[] };
  next: { eyebrow: string; title: string; text: string; chips: string[]; more: string };
  cta: { title: string; lead: string; demo: string; author: string };
}
