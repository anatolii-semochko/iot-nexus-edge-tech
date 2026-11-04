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

export const DEMO_TARGETS = {
  // the finest view - every Dashboard, the technical pages too
  home: { path: "/dashboard", account: "admin", expect: "Dashboard" },
  energy: { path: "/dashboard/16", account: "energy", expect: "Energy" },
  ledger: { path: "/dashboard/15", account: "energy", expect: "Energy Ledger" },
  heating: { path: "/dashboard/17", account: "heating", expect: "Heating" },
  aquarium: { path: "/dashboard/1", account: "visitor", expect: "Planted Aquascape" },
  aquariums: { path: "/dashboard/18", account: "visitor", expect: "Aquariums" },
  weather: { path: "/dashboard/5", account: "visitor", expect: "Weather" },
  ai: { path: "/ai-assistant", account: "owner", expect: "AI Assistant" },
  processes: { path: "/processes", account: "engineer", expect: "Processes" },
  library: { path: "/library", account: "owner", expect: "Library" },
} satisfies Record<string, DemoTarget>;

export type DemoTargetKey = keyof typeof DEMO_TARGETS;

const BASE = (import.meta.env?.PUBLIC_DEMO_URL ?? "").replace(/\/$/, "");

/** The demo's address of a target, in the role, in this page's language; no demo configured - "#". */
export const demoLink = (locale: Locale, key: DemoTargetKey = "home", account?: string): string => {
  if (!BASE) return "#";
  const t = DEMO_TARGETS[key];
  const q = new URLSearchParams({ account: account ?? t.account, lang: locale });
  return `${BASE}/?${q}#${t.path}`;
};
