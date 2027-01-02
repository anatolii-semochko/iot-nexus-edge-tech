// The engineers' page (/engineers/, 2026-12-30, the user): the repositories, the build, a package and what it gets, the ready
// methods, the daily work, the first steps. Written in Ukrainian first. The facts - Rasbora README.md, AGENTS.md sections 4, 10,
// 31, 33, "Several project roots", "DNP API and project migrations", docs/CREATING_A_TARGET_PROJECT.md, Makefile, scripts/new-project.sh,
// .github/workflows of the core and the aquarium, apps/api/src/apiPlugins.ts, apps/orchestrator/src/{processPlugins,apiClient}.ts.
export interface Card {
  title: string;
  text: string;
}
export interface Head {
  eyebrow: string;
  title: string;
  lead: string;
}
export type SectionKey = "begin" | "repos" | "layers" | "build" | "package" | "code" | "dashboard" | "kit" | "rules" | "versions" | "work" | "start" | "assistant";
export type RepoKey = "core" | "aquarium" | "home" | "site" | "own";
export type SampleKey = "node" | "contract" | "process" | "api" | "ui";
export type KitKey = "read" | "write" | "show" | "alarm" | "time" | "load" | "simulate" | "config" | "ai" | "ui" | "uiParts";
export type WorkKey = "simulate" | "test" | "frames" | "logs" | "agent" | "update";
export type VersionKey = "core" | "images" | "library" | "own" | "database" | "settings";
// what the assistant does - each checked in real conversations on the local demo (2026-12-30)
export type AssistantKey = "state" | "install" | "config" | "advice" | "rules" | "control" | "improve" | "report" | "docs";
export type StartKey = "clone" | "create" | "process" | "run" | "add";

export interface StartPath {
  title: string;
  lead: string;
  steps: Card[];
}

export interface EngineersContent {
  seoTitle: string;
  description: string;
  short: string;
  hero: { eyebrow: string; title: string; lead: string; alt: string; contents: string; code: string };
  nav: Record<SectionKey, string>;
  // two ordered paths into the documentation (2026-12-31, the user: a newcomer didn't find the first steps);
  // the links by position - views/Engineers.astro
  begin: Head & { easy: StartPath; pro: StartPath; stuck: { title: string; fix: string; ask: string } };
  repos: Head & {
    alt: string;
    figure: { alt: string; open: string; closed: string; yours: string; core: string; coreSub: string; aquarium: string; home: string; own: string; ownSub: string; demo: string; on: string };
    cols: [string, string, string];
    rows: Record<RepoKey, [string, string, string]>;
    note: string;
  };
  // six cards in the order of the home page's layers (their tags and titles - i18n/home-blocks.ts)
  layers: Head & { exchange: string; texts: [string, string, string, string, string, string]; code: string; more: string; scheme: string };
  build: Head & {
    alt: string;
    figure: { alt: string; core: string; own: string; images: string; unchanged: string; both: string; computer: string; ready: string; folders: string; mounted: string; ui: string };
    ways: [Card, Card];
    note: string;
  };
  package: Head & {
    alt: string;
    figure: { alt: string; file: string; reader: string; after: string; catalog: string; gateway: string; orchestrator: string; api: string; browser: string; database: string; assistant: string; restartApi: string; restartGateway: string; restartOrchestrator: string; rebuild: string; once: string };
    free: string;
    freeItems: string[];
    note: string;
  };
  code: Head & { items: Record<SampleKey, Card>; source: string; example: string; note: string };
  dashboard: Head & { alt: string; shot: string; items: [Card, Card, Card]; own: string; rights: string; source: string; guide: string; demo: string };
  kit: Head & { cols: [string, string]; rows: Record<KitKey, string>; note: string; links: [string, string, string] };
  rules: Head & { items: Card[] };
  versions: Head & {
    figure: { alt: string; core: string; today: string; next: string; packages: string; main: string; mainSub: string; move: string; database: string; databaseSub: string };
    cols: [string, string, string];
    rows: Record<VersionKey, [string, string, string]>;
    update: string;
    steps: [Card, Card, Card, Card];
    back: Card;
    limit: Card;
    releases: string;
    changes: string;
  };
  work: Head & { items: Record<WorkKey, Card> };
  start: Head & { items: Record<StartKey, Card>; need: string; docs: string; guide: string; talk: string; };
  join: { lead: string; links: [string, string, string] };
  assistant: Head & { shot: string; stepsTitle: string; steps: [Card, Card, Card]; canTitle: string; can: Record<AssistantKey, Card>; limit: Card; control: string; docs: string; demo: string };
  further: string;
}
