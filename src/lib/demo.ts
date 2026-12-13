// Links into the live demo (the user, 2026-11-03): each leads to the demo's page the text is about, in
// the role that opens it (the demo's guest roles - `?account=<link name>`, demo migration 033) and in the
// visitor's language (`?lang=` - nexus-edge accountLink.js). The pages and roles live here only;
// scripts/check-demo-links.mjs opens every one as a fresh visitor and checks it still works (the demo's
// configuration may move a page).
import type { Locale } from "../i18n/config";

export interface DemoTarget {
  // the application's route (its hash path)
  path: string;
  // the guest role's link name
  account: string;
  // what the opened page shows (its breadcrumb's last item / title) - for the check
  expect: string;
}

// a Dashboard card by its titles' path (`?at=`), never its id - the ids are each database's own (the
// server's differ from a local demo's; the links led to a card the role could not see - 2026-11-07)
export const DEMO_TARGETS = {
  // the finest view - every Dashboard, the technical pages too
  home: { path: "/dashboard", account: "admin", expect: "Dashboard" },
  energy: { path: "/dashboard?at=Energy", account: "energy", expect: "Energy" },
  ledger: { path: "/dashboard?at=Energy/Energy Ledger", account: "energy", expect: "Energy Ledger" },
  heating: { path: "/dashboard?at=Heating", account: "heating", expect: "Heating" },
  aquarium: { path: "/dashboard?at=Aquariums/Planted Aquascape", account: "visitor", expect: "Planted Aquascape" },
  aquariums: { path: "/dashboard?at=Aquariums", account: "visitor", expect: "Aquariums" },
  // the demo's two other tanks (2026-12-12): a simple 250 l tank with a sponge filter and a heater, and a 450 l
  // cichlid tank with a canister filter and a circulation pump - neither with CO2 or fertilizers
  calmTank: { path: "/dashboard?at=Aquariums/Calm Tank", account: "visitor", expect: "Calm Tank" },
  cichlidTank: { path: "/dashboard?at=Aquariums/Cichlid Tank", account: "visitor", expect: "Cichlid Tank" },
  weather: { path: "/dashboard?at=Weather", account: "visitor", expect: "Weather" },
  ai: { path: "/ai-assistant", account: "owner", expect: "AI Assistant" },
  processes: { path: "/processes", account: "engineer", expect: "Processes" },
  library: { path: "/library", account: "owner", expect: "Library" },
  // the metal shop (the Factory section, 2026-11-19; the guests see its processes - demo migrations 068, 071)
  factory: { path: "/dashboard?at=Factory/Metal shop", account: "visitor", expect: "Metal shop" },
} satisfies Record<string, DemoTarget>;

export type DemoTargetKey = keyof typeof DEMO_TARGETS;

const BASE = (import.meta.env?.PUBLIC_DEMO_URL ?? "").replace(/\/$/, "");

/** The demo's address of a target, in the role, in this page's language; no demo configured - "#". */
export const demoLink = (locale: Locale, key: DemoTargetKey = "home", account?: string): string => {
  if (!BASE) return "#";
  const t = DEMO_TARGETS[key];
  const q = new URLSearchParams({ account: account ?? t.account, lang: locale });
  return `${BASE}/?${q}#${encodeURI(t.path)}`;
};
