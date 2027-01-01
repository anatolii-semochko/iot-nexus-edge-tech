// The "Integrations and AI" page (/integrations/): the outside services, the site's other systems, the people
// and the AI assistant, MCP. Every claim is marked live / possible / planned. English is the source.
import type { CapStatus } from "../capabilities/types";

export interface IntItem {
  status: CapStatus;
  text: string;
}

export interface IntSection {
  eyebrow: string;
  title: string;
  lead: string;
  items: IntItem[];
}

export interface IntegrationsContent {
  title: string;
  description: string;
  eyebrow: string;
  slogan: string;
  lead: string;
  status: Record<CapStatus, string>;
  services: IntSection & { alt: string };
  systems: IntSection;
  // the site as a node of a bigger system - MCP, the API
  external: IntSection;
  people: IntSection & { more: string };
  // the channels the core has (the guide's table: docs/guide/platform/notifications.md) - keep both current
  notify: { eyebrow: string; title: string; alt: string; lead: string; head: string[]; rows: string[][]; notes: string[]; demo: string; more: string };
  ai: {
    eyebrow: string;
    title: string;
    lead: string;
    // the assistant's work from installation to servicing - each a card
    stages: { tag: string; title: string; text: string }[];
    limits: IntItem[];
    more: string;
    alt: string;
  };
  mcp: { eyebrow: string; title: string; text: string; points: string[]; more: string };
  cta: { title: string; lead: string; demo: string; capabilities: string };
}
