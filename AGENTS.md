# rasbora-site - AGENTS.md

The public website of the Rasbora platform: **rasbora.org**. The
living technical reference of this repo - keep it current with every
change. The roadmap / journal of the whole package is `../AGENTS_TO_DO.md`
(Ukrainian); if the two disagree on this repo's state, this file wins.

## 1. What the site is

- A product site with a technical look. The home page (content by
  `../CONTENT_BRIEF.md`): a dark hero with the demo's screens; the
  platform (its layers and what every system on it gets); what it makes
  possible (green energy first, heating, the aquarium lower, other
  industries and what comes to the demo); the learning from its own data;
  the AI; the Library teaser (fixed packages); the open core (Apache-2.0)
  and the demo - the only call to action. Its screens are the docs'
  screenshots (`/docs-screens/`, synced from Rasbora); its pictures -
  3D renders in the Dashboard's style (`src/assets/pictures/`: the
  Dashboard's folders plus the site's own - bus, flows, layers, autonomy;
  since 2026-11-01 the island versions, as on the Dashboard:
  aquariums-island, autonomy-island, bus-island, heating-seasons,
  layers-night, flows-island (2026-11-01 - no studio ones left); the home
  page's own (2026-11-04, ordinary transparent pictures): zoo-house (the
  story), layers-stack (the six layers), slow-panorama (slow processes);
  made by `../images/dashboard/v2/make_folder_renders.py`, `blender -b -P
  make_folder_renders.py -- <scene> 1440 128`). **All the pictures'
  decisions, templates and data are in `../images/dashboard/PICTURES.md`
  - start every improvement or new picture from it, and keep it current.**
  In short: the base for the folders' pictures (since 2026-11-01) is the
  island (the platform in an open sea under a sky - autonomy, ecology,
  economy; day or a light night); the Premises pictures' base is the
  countryside (a meadow, a far forest, fields, an asphalt road, the town's
  outskirts at the horizon); options on top per the picture's theme (sun,
  clouds, moon, constellations, sea animals, snow...) as the user names
  them; the camera and the platform's layout never change; keep the sun
  and anything important inside the middle the Dashboard card shows.
- Lower-level pages - the technical side of Rasbora (features to
  stress - from the content base, section 6).
- **Docs** (`/docs`) - how to work with the system (help), in depth.
- **Library** - the public catalog of DNPs (Device / Node / Process
  packages): generated from the Rasbora repo at build time.
- **Demo** - links to the live panels at `demo.rasbora.org` (a shared
  read-only Rasbora instance with simulations - the separate Rasbora
  Demo project; its database persists, the visitors' conversations are kept
  a day).

## 2. Decisions (2026-10-17)

- Static-first: **Astro** (pages, React islands only where interaction
  needs them) + **Starlight** (the docs: search, navigation, i18n, dark
  theme). No backend, no database, no admin panel - content is generated
  and maintained in git (by Claude; an admin can be added if ever needed).
- Languages: **en** (default, at `/`), **es**, **de**, **uk** (at
  `/es/`, `/de/`, `/uk/`); the browser's language detected on the first
  visit, the choice remembered, a switcher on every page; hreflang on
  every page.
- SEO / AI search: sitemap, hreflang, JSON-LD (SoftwareApplication,
  Organization, FAQ where it fits), Open Graph / Twitter cards, `llms.txt`.
  Every page (2026-12-01) carries a base JSON-LD graph (`src/lib/jsonld.ts`):
  WebSite, the page (WebPage; an Article for /solutions/, /hardware/, /why/;
  a TechArticle for the guide), its author, the breadcrumbs - the site's
  layout and the docs' `Head` override (`components/docs/DocsHead.astro`);
  a page adds its own nodes beside it (the home, the author; the factory
  automation page's FAQPage). The breadcrumbs name the sections above with a
  page of their own (Solutions, Factory, Aquarium, Library). A page may pass
  its picture (`ogImage`) - the link preview, 1200 wide JPEG, the meta tags
  with its real size; else `/og-image.png`. The meta description - whole
  sentences up to 160 characters (`src/lib/seo.ts`; the page's text is not
  touched); in the guide a short one gets its section's name, and a title
  another guide page has too gets its section's (`DocsHead.astro`).
- English-only content (`ENGLISH_ONLY` in `src/i18n/config.ts`, 2026-12-01):
  the Library's packages and READMEs are only in English (`lang="en"` on
  them). Each language keeps its address and its interface (the visitor's
  language is not lost - the user, 2026-12-01), but only the English page is
  indexed: the language versions are canonical to it, `noindex, follow`, out
  of the sitemap; hreflang en + x-default only, the English pages' sitemap
  entries without alternates. `deploy/Caddyfile` redirects (301) any
  `/en/...` to the root; a missing page under `/uk|de|es/` gets that
  language's 404 (`views/NotFound.astro`, never indexed; the root's - the
  docs' English one). The visitor's language (`components/LangMemory.astro`,
  the site's layout and the docs' head): the switcher's choice is remembered
  (localStorage `ne-lang`) and wins on every page - a link in another
  language goes to the remembered one; a first visit to a language page takes
  its language, to an English page - the browser's. README links to another
  package are relative (`../<slug>/` - the page's language kept). The demo is
  never indexed (its own X-Robots-Tag and
  robots.txt; the robots.txt lets in only the link preview bots - LinkedIn, Facebook, X, Slack, Telegram,
  WhatsApp, Discord - which read it before the og tags, 2026-12-23); `deploy.sh` recreates Caddy when the
  Caddyfile changes.
- Visit statistics (2026-12-01): Umami 3 on the server (`deploy/docker-compose.prod.yml` - `umami`, `umami-db`;
  Caddy `STATS_DOMAIN`, default `stats.<SITE_DOMAIN>`, noindex); its secrets generated by `make-env.sh`; the
  tracker (`components/Stats.astro` on the site and in the docs, the core's UI `index.html` for the demo) only
  when `PUBLIC_UMAMI_WEBSITE_ID` / `UMAMI_DEMO_WEBSITE_ID` are set (Umami's Settings -> Websites); Do Not Track
  respected; the privacy notice names it. Setup - `deploy/README.md` 6a. Click events (2026-12-22, `Stats.astro`,
  one delegated listener): `demo-open` (from, place header / main / footer, target - the demo's route) and `outbound`
  (to: repo / author-github / linkedin / email / github; from); the privacy notice (de / en) names them and the
  city / region Umami derives from the IP. The demo's SPA routes are page views already (`/#/...` paths).
- Hosting: the static build on the demo's VPS behind Caddy (a KVM VPS in the EU - the provider is named in the
  privacy notice, `src/lib/legal.ts`); DNS - A / AAAA records at the domain's registrar (no proxy). Only the
  demo's UI is exposed.
- Domains: `rasbora.org` (site), `rasbora.org/docs` (docs),
  `demo.rasbora.org` (live panels).

## 3. Content model (planned - stage A3)

- Astro content collections with typed schemas: pages and docs as
  Markdown / MDX per language; features, solutions, screenshots as data
  (YAML / JSON); components render them - a data-configured template, not
  hand-written HTML per page.
- Generated at build: the Library catalog and parts of the docs from the
  Rasbora repo (`library.json`, DNP READMEs / docs) - always current.
- Incremental updates, not a rewrite: the last Rasbora commit the
  content was synced to is recorded in the repo; a sync updates only the
  pages its changes touch. A translation records the hash of the English
  source it was made from - only changed pages are retranslated.
- One glossary of terms (DNP, WEM, node, process, ...) for all languages.

## 4. Tooling

- `/site-content` (Claude command, planned - stage E) - update the
  content from the Rasbora changes since the last sync, with the
  glossary and tone rules.
- `/capture-screens` (iot `.claude/commands/`) - re-takes the guide's screenshots (below), which are
  the site's too (`/docs-screens/`, copied by `sync-docs.mjs`). The site's own set
  (`scripts/capture-screens.mjs`, `src/assets/screens/`) was removed 2026-11-12 - nothing used it.
- The core README's GIF (2026-11-12) - `scripts/capture-readme-gif.mjs`: a scripted walk (Dashboard,
  the navigator, the energy field, heating, the AI Assistant) signed in as the guide's account, in English
  and the light theme, into `RASBORA_PATH/docs/readme/demo-walk.gif` (ImageMagick `CAPTURE_CONVERT_BIN`:
  960 px, 160 colours, ~0.8 MB). The walk follows the demo's cards - change it with the demo.
- `manual: true` in a screens.json frame (2026-12-31) - taken only when named: the core guide's `first-*` need a new,
  empty installation (`CAPTURE_DEMO_URL` and its admin account set for the run). `pic-*` - 3D pictures, no frame.
- `astro dev` may keep showing a page's English fallback after sync-docs - restart `rasbora-dev`.
- The guide's screenshots (2026-10-31) - `scripts/capture-docs-screens.mjs`:
  the frames of `RASBORA_PATH/docs/guide/_screens/screens.json` ({name,
  path, width?, height?, click?: [texts], js?, waitMs?, clip?: selector, scale?: a small clip rendered
  larger and sharp})
  from the demo, signed in (`CAPTURE_DOCS_USER` / `CAPTURE_DOCS_PASSWORD` -
  the test account; the account's language set to English for the run and
  put back), each in the light and the dark theme, as
  `<name>-light.webp` / `-dark.webp` - one English set for every language.
  A page writes `![caption](screen:<name>)`; sync-docs turns it into the two
  images (shown by the theme, `starlight.css` `.ne-shot`) and copies them to
  `public/docs-screens/` (gitignored).
- The language switcher shows the flags (`src/assets/flags/` - the same as
  the NE interface's, from the sevens projects).

- `tools/ops-mcp/` (2026-11-04) - the operations MCP server `rasbora-ops`
  (stdio, on the operator's machine): the local demo stack and the server
  over SSH - containers' status and logs, restarts, read-only SQL, the
  API's reads as the internal service, the EdgeX keeper, HTTP / TLS checks,
  the link crawl of the site, deploys, the CPU picture (`ops_cpu`: cores,
  steal, vmstat, D-state processes, containers). Typed tools, no free shell; changes
  to the system itself - the instance's Rasbora MCP server. Its targets -
  `tools/ops-mcp/targets.json` (gitignored; `targets.example.json`). The
  tools and the setup - `tools/ops-mcp/README.md`.

## 5. Conventions

- Code, comments, file names - English; no emoji outside UI content.
- No hardcoded config (hosts, URLs, keys) - `.env` / config files.
- Accessibility and performance first: semantic HTML, keyboard reachable,
  `prefers-reduced-motion` respected, images responsive (AVIF / WebP),
  no layout shift, Lighthouse 95+ as the bar.
- Commit only when asked; pushing is the user's.

## 6. Sources of the content

- `../CONTENT_DETAILS.txt` - the user's notes on what to stress (raw,
  unstructured, growing) - the base, together with the analysis of the
  Rasbora repos and docs (`../rasbora/AGENTS.md`, `README.md`,
  `docs/`, the Library).
- Filling the site with content is a later stage (E) - after the user's
  list of features is complete.

## 7. Structure (stage A3)

- `astro.config.mjs` - Starlight owns the i18n (en at the root, es / de /
  uk prefixed) and serves the docs at `/docs` (`src/content/docs/docs/`,
  `src/content/docs/<lang>/docs/`); `.env` is loaded for the config
  (`vite.loadEnv`); sitemap with hreflang.
- `src/i18n/config.ts` - the locales, `localizePath`, `splitLocale`,
  `prefixedLocales` (the `[lang]` routes' static paths). `src/i18n/ui.ts`
  - the product pages' copy per language, one typed shape (a missing key
  is a type error). Home, Platform and Solutions: en and uk written
  from `../CONTENT_BRIEF.md`; de and es translated from the
  reviewed English (2026-10-31). Platform - the way a
  value travels (a markup diagram), the layers with the demo's screens, the
  stack, "where it goes next"; Solutions - energy and heating, the aquarium
  (the light story signed by the author, `components/LightDayChart.astro` -
  the light per day as the area under the curve, status badges Live /
  Partly / Planned), the industries table and the AI's roles. Author
  (`views/Author.astro`, a portfolio page): role, what was built, other
  GitHub repos, skills, contacts; JSON-LD Person with sameAs from
  `lib/owner.ts` (`.env` PUBLIC_AUTHOR_*); linked from the header, the
  footer (an Author column, the copyright name) and the home's author line;
  de and es translate its texts over `...en.author` (names, repos, tags).
  Its e-mail - `PUBLIC_AUTHOR_EMAIL` (footer, Author, Equipment).
  No blocks that praise the author or list "how he solves problems" - here or on the solution pages (2026-12-31, the user):
  the reader sees it in the articles, the docs, the schemes and the demo; one photo on the site. The same facts as plain
  text for AI agents - `/author.md` (`pages/author.md.ts`, in llms.txt too). The CV, the role sought and the work format -
  only when the job search starts.
  The doors into the documentation (2026-12-31): `/engineers/#begin` (after the page has shown what the platform is, before the
  commands) - two ordered paths, Easy Start and Developer Start;
  the link blocks `start` and `device` (`i18n/link-blocks.ts`) on the home, the Library, the protocol, hardware, platform
  and demo pages. A new topic page an engineer may land on gets them too. The check - `ne-development/tools/audience-ways.py`
  over a build: not only the number of clicks, also the link's words and how low on the page it stands.
  The author's documents (2026-12-12): `/author/documents/` (`views/AuthorDocuments.astro`, texts
  `i18n/documents.ts`) - the specialist diploma with its supplement, the 1990 - 1991 radio electronics
  and informatics awards, the music school; each the original's photo (`assets/documents/*.jpg`,
  straightened from the user's photos and cropped to the page's own edges - the wooden table in the corners (a
  cut-out onto black was tried and dropped, the user), the diploma's series and numbers painted over) beside its text
  (uk - the documents' own words, en / de / es - the translation). A block with the diploma's thumbnail
  under the Author page's education links to it.
- The site's navigation (2026-12-12, before the release - the link graph checked from the home page, the main
  content's links only): every page within two clicks; `/hardware/` (`views/HardwareHub.astro`, texts
  `i18n/hardware/hub.ts` + ui.ts `solutions.hardware`) - the hub above the boards' pages (how to choose, the
  four boards, side by side, the prototypes on perfboard, further), the boards' and the control unit's eyebrows
  link back to it, the home's "01 / Field" card and the Solutions page's hardware title lead to it; the home
  shows the metal shop beside heating and the aquarium (`home.factory`); `/demo/` - the ways in (`demo.places`,
  each a lib/demo.ts target), linked from the footer and the home's demo card (the header's button opens the demo
  itself); the Solutions page's aquarium block links the hub's sections (`#directions`, `#build`, `#light`,
  `#autonomy`, `#calibration`), not every page; the aquarium pages' side list splits the articles - the physical
  build (`BUILD_SLUGS`) and the light; the services and their calibrations link each other (aquarium/index.ts
  `SCHEME_LINKS`). `scripts/check-lang.mjs` reads the documents, the hardware hub, the control unit and the
  factory too.
- The pages behind the home's "What Rasbora is" block (2026-11-05; the
  author promoted softly, Rasbora first): `/why/` (`views/Why.astro`),
  `/capabilities/` (`views/Capabilities.astro`, slogan B, statuses Live /
  Possible / Planned), `/integrations/` (`views/Integrations.astro` - the
  buses, the AI, external control: the object as a managed node over MCP /
  API), `/your-equipment/` (`views/Equipment.astro`, slogan C - retrofit
  of old equipment and objects from scratch); each with its own i18n
  folder `src/i18n/<page>/{types,en,uk,es,de,index}.ts`; their 3D pictures
  `capabilities-bus` / `-scale`, `integrations-hub`, `equipment-retrofit`.
  `/why/` and `/integrations/` redone 2027-01-02: shorter texts, a picture at every section - mostly the library's, two new
  (`why-ninth`, `int-business`); the pages' order of pictures - `STORY`, `NEEDS`, `RESULTS` (Why), `STAGES` (Integrations). Anchors
  linked from elsewhere: `/integrations/#services`, `#external`, `#notifications`, `#mcp`.
  The home (slogan A): the block's three cards lead to them, its picture
  floats in the right column; the six-layers picture without layer marks.
- One header everywhere: the docs render the site's dark
  `components/Header.astro` (`docs` mode) through Starlight's Header
  override `components/docs/DocsHeader.astro`; its tokens and classes are in
  `styles/chrome.css`, imported by `global.css` and `starlight.css`
  (`--sl-nav-height: var(--header-h)`, Starlight's menu button restyled -
  44px, as the language switcher, at the right edge, 12px after it). The
  same row everywhere (the `.wrap`, centered `--max`), `--header-h` 64px -
  the demo's header height, scrolled or not (2026-11-07: a header shrinking
  on scroll left a gap under it - dropped). A desktop: fixed at the top (a
  spacer keeps the page below it), one row - 761..1023px the mark without
  the name and the flag without the code, tighter; a phone: the brand's
  row (the flag only) goes up with the page, the sections' row stays at the
  top - the header fixed (as the docs') and moved up by a scroll-driven
  animation (`animation-timeline: scroll()`, the compositor's - a sticky
  header with a negative top shook while scrolling) by the scroll's own
  amount up to `--row1` (the sections' row's offset), the space under it
  `--header-total` (both measured by the script, a ResizeObserver, written
  only on a change) - nothing opens between them over the dark / light
  blocks; the timeline in a rule of its own (the minifier folded it into
  the `animation` shorthand, which Chrome drops); no scroll-driven
  animations - sticky. The sections' row swiped without a scrollbar. The demo button - "Demo"
  (`nav.demoShort`) up to 1023px. The docs within the site's column:
  the sidebar and the page shifted by `--ne-gutter` ((100% - --max) / 2 - no
  script measures anything, so the page never re-fits while it loads; the
  scrollbar's place is always kept, `html { overflow-y: scroll }`, global.css
  and starlight.css, 2027-01-01); narrower - "On
  this page" first (`--ne-toc-width`: 13rem .. the sidebar's width), then
  the page. The search
  and the theme are on top of the docs' sidebar
  (`components/docs/DocsSidebar.astro`); on narrow screens the sections are
  in the mobile menu (`components/docs/DocsMobileMenuFooter.astro`). The
  sections - one list, `lib/nav.ts`.
- `styles/starlight.css`: `--sl-color-black` is dark only in the dark
  theme - Starlight uses it as the light ground in the light theme (the
  search field, its dialog). Starlight's missing UI strings (the search
  results in uk and de) - `src/content/i18n/<lang>.json`.
- "Errors and fixes" (`/docs/troubleshooting/`, the core's guide) is linked where a question about an error arises:
  `lib/troubleshooting.ts` (its parts' anchors per language - they follow the page's headings) and the link block `errors`.
- Wording about the AI (2026-12-31, the user): permissions and safeguards (повноваження, захист від помилок), never
  "kept within limits" / "under control".
- The "Works with Rasbora" mark (`components/WorksWith.astro`, 2026-12-31, the user): a hint to equipment makers without a
  word of explanation, one on a page - Demo, aquarium makers, renovators, Your equipment, Control unit (on our board's
  picture). Its links are `TARGETS` there: now the scheme `#architecture` of the makers' / the renovators' page, later the cooperation section. No block about it.
- An anchor to a section opens it right under the header (`main section[id]` in `styles/global.css`); no `scroll-margin-top` on
  a page's sections - it shows a stripe of the section above.
- Links have one look, in one file - `styles/links.css` (the colours - `chrome.css`, for the docs too): no underlines, no
  arrows. A link in a text, a list or a table needs no class; one that stands alone - `.link-more`; a title -
  `.title-link`; up - `.back`; a page's contents - `.toc`. A page never styles a text link itself:
  `npm run check:links` (a part of every `npm run build`) stops the build. Never write `a:not([class])` - Astro adds a
  class to every element of a page with styles, the rule matches nothing (so the links drifted apart until 2026-12-31).
- A whole card (`a.card`,
  `a.block`), a section's title (`.title-link`) or a screenshot
  (`a.shot-link`) leads further (`styles/global.css`). Home's cards lead to
  the Platform's anchors (`#flow`, `#gateway`, `#model`, `#processes`,
  `#alerts`, `#people`, `#operations` - by screenshot, the same in every
  language), Solutions' anchors and the guide's pages; Platform's and
  Solutions' blocks lead to the guide's pages.
- Routes: `src/pages/<page>.astro` (en) and `src/pages/[lang]/<page>.astro`
  are one-line wrappers of `src/views/<Page>.astro` (Home, Platform,
  Solutions, Library, LibraryItem, Demo, Author) - one view per page for every
  language.
- `src/layouts/Site.astro` - the head (title, description, canonical,
  hreflang + x-default, Open Graph, JSON-LD), the header, the footer, the
  language script: a remembered choice (localStorage `ne-lang`) wins; a
  first visit to an English page goes to the browser's language once.
- `src/components/` - `Logo` (concept 01 "Nexus node"), `Header` (on a
  phone the sections scroll sideways under the brand), `LanguageSwitcher`
  (a native `<details>` menu - no script to open), `Footer`.
- The logo in 3D (2026-11-12, replaces the two-tone one of 2026-11-01): the yellow hub, three blue
  nodes, white connectors darkening to their ends - one image for every ground (`src/assets/logo-3d-blue.png`,
  `Logo.astro`); rendered by `../images/dashboard/v2/make_folder_renders.py` scene `logo-single` (the model
  `ne_logo_blue`, the pictures' connections standard - `../images/dashboard/PICTURES.md` 13). The flat one in
  the same colours: `src/assets/logo-mark.svg` (the docs' logo) and `public/favicon.svg`; `favicon.ico`,
  `apple-touch-icon.png` and the logo in `og-image.png` from the 3D render. The demo uses the same
  (Rasbora `apps/ui/src/assets/brand/mark-3d.png`). The demo's logo links back here (`HOME_URL`/`HOME_LANGS` in
  `demo/.env`); the site's demo links stay in the same tab (the user,
  2026-11-01).
- `src/styles/global.css` - the design tokens (design B "Blueprint": light
  pages on a blueprint grid, dark hero / footer; IBM Plex via fontsource -
  no third-party font requests); `src/styles/starlight.css` - the docs in
  the same type and accent.
  The title block with a picture has one standard (2026-12-29, the user: the text leads): `.title-row` >
  `.hero-text` + `img.hero-pic` (or a block of pictures), 440 px at most on the right, under the text below
  1100 px. Outside it: Home (the pictures under the text), the author's portrait.
  `/architectures/network-security/` uses it too; the other architecture pages keep the wide picture under the title.
- `src/lib/library.ts` - the Library from the CORE repo
  (`RASBORA_PATH`/devices): `library.json`, the kind by folder,
  `node.yaml` supports / devices by role, `docs/README.md` (marked); the
  slug - the catalog id; "Source" links - `PUBLIC_CORE_REPO_URL` /
  `PUBLIC_CORE_REPO_BRANCH`. Only the public CORE.
  A package page also shows its other documents under the README, each under
  its anchor - `docs/wiring.md` (#doc-wiring), `firmware/README.md`
  (#doc-firmware), `pcb/README.md` (#doc-pcb), whichever exist (2026-12-01).
  Their relative links are rewritten (marked `walkTokens`): a rendered
  sibling document - its anchor; the package's own png / jpg / webp / svg /
  gif / pdf / zip / csv - `/library-files/<slug>/<path>` (copied into the
  build by `pages/library-files/[...path].ts`, only the linked ones);
  another package's `docs/README.md` - its page; code and folders - the
  source repo (`tree` / `blob`).
- The docs (`/docs`) - generated from the Rasbora repo's user guide
  (`RASBORA_PATH/docs/guide`, translations in `docs/guide/<lang>/`) by
  `scripts/sync-docs.mjs` (npm `prebuild` / `predev`) into
  `src/content/docs/docs/` and `src/content/docs/<lang>/docs/` (gitignored);
  a missing translation - Starlight's English fallback; the guide is a tree
  (a folder - a section, `order` in the front matter -> `sidebar.order`);
  the sidebar - `src/lib/guideSidebar.mjs` (astro.config): a group per
  section labelled by its index's title in every language, "Overview"
  first, then by `order`.
- The projects' guide parts (2026-11-10) - `GUIDE_PARTS` (comma-separated
  `docs/guide` dirs, relative to the site; the deploy mounts the aquarium repo
  and passes `/aquarium/docs/guide`): copied over the core's guide (pages,
  translations, `_screens`); `capture-docs-screens.mjs` reads each part's
  `_screens/screens.json` and saves its frames beside it.
- The site's own docs pages (2026-11-01) - `docs-overlay/` (the guide's
  tree, `<lang>/` translations), copied over the guide by sync-docs: the
  core knows no demo, so pages about the demo live here. A link
  `[text](demo:<query>)` becomes `PUBLIC_DEMO_URL/<query>` (no demo URL -
  the text alone). Now: `getting-started/roles.md` - the guest (a public
  page), the owner, the operator, the engineer, the administrator, each with
  its demo link `?account=visitor|owner|energy|heating|engineer|admin`
  (demo migration 033's guest roles, all read only).
- The links into the demo (2026-11-03): only through `src/lib/demo.ts`
  `demoLink(locale, target)` - `DEMO_TARGETS` (home, energy, ledger,
  heating, aquarium, aquariums, weather, ai, processes, library): each the
  demo's page (`#/<route>`), the guest role that opens it (`?account=`) and
  what it shows (`expect`); the page's language goes along (`lang=` -
  Rasbora reads it). The header, the footer, the home, the author, the
  demo page - `home` (the admin's view - everything); Solutions - energy,
  heating, aquarium; the aquarium pages - aquariums / aquarium; the docs'
  `demo:` marks get `lang=` from sync-docs. `npm run check:demo-links`
  (`scripts/check-demo-links.mjs`, after a build) opens every distinct demo
  link of `dist/` as a fresh visitor and checks the page, the guest role,
  the language and the `expect` text - run it after changing the demo's
  Dashboard or roles (the cards' ids are the demo's data).
- `src/pages/robots.txt.ts`, `src/pages/llms.txt.ts` - by `SITE_URL`.
- `/architectures/network-security/` (2027-01-01): a 3D picture per section beside its text, the sides in turn (`beside` in
  `views/ArchitecturePage.astro`, `src/assets/pictures/security/`, PICTURES.md sec-*); a section's `note` - a line under its points.
  All the section's pages the same way (`NEXT` in the view - the pages with it and their link blocks).
  How such a page is reworked - the skill `improve-page` (`../.claude/skills/`).
- `/hardware/raspberry-pi/` has a view of its own since 2027-01-01: `views/RaspberryPi.astro`, texts `src/i18n/raspberry/`
  (the specifications, interfaces, stages and datasheets stay in `src/i18n/hardware/`; shown open at the end, never folded - the user). The large
  dark block `.unit` leads to `/hardware/control-unit/`; `#server` is linked from elsewhere - keep it. Pictures -
  `src/assets/pictures/raspberry/` (PICTURES.md, rpi-*).
- The hardware pages (2026-11-07): `/hardware/stm32/`, `/hardware/esp32/`, `/hardware/raspberry-pi/` (with
  `#server`) in every locale - what it is, its job in Rasbora, the Library's packages on it, the other
  hardware; texts `src/i18n/hardware/`, the view `views/Hardware.astro`. Filled 2026-11-07: the pictures
  (`src/assets/hardware/*.webp` - the user's collection `../images/content/`, trimmed, the dirty
  backgrounds whitened, the wires / marks painted out), a specifications table side by side (Pi 4 / Pi 5,
  Blue Pill / Black Pill, ESP32 / ESP32-S3 - checked against the datasheets), sections (points, chips -
  the interfaces, pictures, cards - the variants), the datasheets (raspberrypi.com, st.com, espressif.com
  - st.com refuses bots, the link checker sees 000). The story and practice sections (twice the first
  text), "When to choose" on STM32 / ESP32 and "Which one to choose" on the Pi; `below` / `wide` pictures
  (the pinouts, the STM32 family chart - redrawn from `../images/content/STM32/stm32-family-source.html`
  at DPR 2, no watermark). "How a node is made" (`stages`): a wide 3D render per page - chip, board, open
  case (the ESP32's - the drone's lower body with its camera), at its place - from
  `../images/dashboard/v2/make_folder_renders.py stages-<kind>`; the webp cut by the alpha bbox (4 %)
  with the edges' alpha faded (the shadow catcher's faint pixels otherwise show a rectangle). The page's
  sections are tighter than the product pages' (40px; no paragraph margins at a block's edges).
  `/hardware/#node` - "The node and its firmware" (`NodeParts.astro`; on `/platform/` until 2026-12-31): six parts
  (reads, acts, stays safe, talks over a bus, firmware, a twin) - two paragraphs and component chips each, facts
  from the nodes' firmware (AHT20 / BMP280 / DS18B20, PCA9685 + INA226, the watchdog's 2 s); a 3D
  diorama per part (`make_folder_renders.py node-<id>`, `src/assets/platform/node-<id>.webp`, cut and
  faded like the stages); texts - `ui.ts` `platform.node`.
  `/platform/` (shortened 2026-12-31) - its texts in `src/i18n/platform/` (`types.ts`, uk the original, en / de / es,
  `sources.ts`): one numbering everywhere - the home's six layers: the value's way (each step a link to its section),
  the example's six steps (25.8 C in an aquarium), `#devices` and `#node` (01, the node in four short cards), `#gateway
  #model #bus #processes #people` (the home's `layerLinks` lead to the same anchors), `#operations` with the stack box.
  A section - a short text, three points, one picture (3D, or a large piece of the screenshot - `PIECE`); its detail and
  the whole screenshot are folded under "More detail" (`details`). A demo card, the stack, what is next, the sources.
  In Ukrainian a set point is "задана температура" / "задане значення", never "уставка" (2026-12-31, the user).
  `/solutions/#hardware` - "What Rasbora runs on": the two layers, how to choose, the three pages
  (`ui.ts` `solutions.hardware`).
  Links inside a translated text - `lib/linkText.ts` `linkParts`: `[words](/site/path/)` (localized) or
  `[words](demo:<DEMO_TARGETS key>)` (the demo's page in its role); the home's facts use it.
- The control unit article (2026-12-01): `/hardware/control-unit/` - an industrial-grade controller on a budget
  (a Raspberry Pi, a 24 V supply with a battery, the Raspberry Control Board and its cross-supervising control
  node, the parts' prices, the perfboard prototype). Its own view `views/ControlUnit.astro` and texts
  `src/i18n/control-unit/` (en, uk, de, es), `sources.ts`; the pictures
  `src/assets/control-unit/` (the board's KiCad renders from the core's node docs, the prototype photos, the
  supply and battery cleaned of the sellers' marks), the pulse video `public/media/control-unit/` (a 1 s
  WebM / MP4 loop at the LED's real 1 Hz, autoplay muted). Linked from `/solutions/#hardware` (a fourth
  card) and the hardware pages' "other hardware".
- The legal pages (2026-11-07): `/impressum/` (the legal notice) and `/privacy/` (the privacy policy) in every
  locale, the text in German and English (the German first on `/de/`) - `src/lib/legal.ts`, the view
  `views/Legal.astro`; the provider's data in `lib/owner.ts` (`AUTHOR_LEGAL_FORM`, `AUTHOR_LEGAL_ADDRESS`, the
  e-mail - `PUBLIC_AUTHOR_EMAIL`); linked from the footer's bottom line. The privacy text states the facts of
  deploy/ (Caddy without an access log, the demo's session cookie and container logs, the AI provider, the
  backups' 14 days) - change it with them.
- The uptime check (2026-11-07, `.github/workflows/uptime.yml`): every 30 minutes from GitHub - the site, the
  demo's panel, `/api/health`, the processes' newest heartbeat (a guest session), the TLS certificates
  (>= 14 days); a failed run - GitHub's e-mail to the account that last changed the schedule. It runs from
  the default branch (`main`); the addresses - repository variables `UPTIME_*`.
- The link preview and the icons (2026-11-07): `public/og-image.png` (1200 x 630 - the logo, the name, the
  layers picture; since 2026-12-22 the stairs of `layers-stack-3d.png` larger (stretched up a little, no sparkle), filling the right half, the subtitle on one line; its
  source in `ne-development/images/current/tech/og/`, the earlier one in `prev-versions/tech/og/`).
  Its address in the meta tags carries a version (`src/lib/ogImage.mjs`, `?v=<date>`): the social sites cache a
  picture by its address, so a new `og-image.png` needs a new version there (2026-12-23).
  `public/og-demo.png` - the demo's link preview picture (the live demo card); the demo's UI build names it
  (`LINK_PREVIEW_*` in `demo/.env`, the URL and the image set by `deploy.sh` from the domains; the core's
  `vite.config.mjs` `linkPreview` writes the og / twitter tags), `favicon.ico` (16 / 32 / 48) and
  `apple-touch-icon.png` (180) from the 3D logo; `og:image` / `twitter:image` in `layouts/Site.astro` and in
  Starlight's `head` (astro.config.mjs) - absolute, by `SITE_URL`.
- The name (2026-12-28): Rasbora, earlier Nexus Edge. The Caddyfile sends the other domains to the new ones in one
  step, the path kept: `LEGACY_SITE_DOMAINS`, `LEGACY_DEMO_DOMAINS`, `LEGACY_STATS_DOMAINS`, `LEGACY_REDIRECT_CODE`
  (302 while a move is checked, then 301) in `deploy.env`; unset - nothing is redirected. The presentations' old
  file names (`nexus-edge-*.pdf`) redirect too. Kept at least 180 days for the search engines.
- Search engines (2026-10-31): closed unless `PUBLIC_SEARCH_INDEXING=on`
  (`src/lib/indexing.ts`) - `robots.txt` Disallow, a robots `noindex` meta
  on every page (Starlight's too, `astro.config.mjs` `head`), no sitemap
  link; in production `deploy.env` `SEARCH_INDEXING` sets it and Caddy's
  `X-Robots-Tag` (the site and the demo). No password.
- IndexNow (2026-12-24): with `SEARCH_INDEXING=on` and `deploy.env` `INDEXNOW_KEY` set, `deploy.sh` writes
  the key file (`/<key>.txt`) into the build and, once the new build is live, `deploy/scripts/indexnow.py`
  sends the sitemap's new and changed pages (a page's HTML hashed without the `/_astro/` asset names) to
  `INDEXNOW_ENDPOINT` (api.indexnow.org - Bing, Yandex, Seznam, Naver share it); the hashes of the last
  accepted submit - `$BASE_DIR/indexnow-state.json` (the first run sends every page). A failed submit is a
  NOTE, never a failed deploy. Google does not take IndexNow - its sitemap is submitted in Search Console.
- `src/assets/screens/` - real NE screens (optimized by astro:assets),
  from the demo (`/capture-screens`): `dashboard`, `aquarium-panel`,
  `ai-assistant` (a showcase conversation).
- Checked: the build (133 pages), every page at 390 px without a page-wide
  horizontal scroll (a headless browser with device emulation - a plain
  headless window is never narrower than ~500 px).
- Known: a README's relative links / images inside CORE are not rewritten
  yet.

## 8. The demo (`demo/`, B2 - 2026-10-19)

A Rasbora target project (generated by Rasbora `make new-project`,
no git of its own - part of this repo) built on `rasbora-aquarium`
(Rasbora AGENTS.md "Several project roots"):

- `.env` `AQUARIUM_PATH` - the aquarium checkout. Its `plugins/`,
  `migrations/`, `extra-res/` are the first root ("aquarium") of
  `EXTRA_API_PLUGINS_DIR` / `EXTRA_PROCESS_PLUGINS_DIR` /
  `EXTRA_MIGRATIONS_DIR` / `EXTRA_RES_DIR`, the demo's own the second
  ("demo"); the UI image copies the aquarium's plugins, then the demo's
  (`apps/ui/Dockerfile`, a second named build context).
- Stack `rasbora-demo` (UI 8082, API 3123 - `.env`), `make up-all`.
- The UI with live reload (2026-11-09): `make ui-dev` (`scripts/ui-dev.sh`) - Vite's dev server over
  Rasbora's `apps/ui` on `UI_DEV_PORT` (8092), the aquarium's and the demo's plugins linked into
  `.ui-dev/plugins` (as the Dockerfile copies them), `/api` and `/ws` through the running stack's UI
  (`UI_PORT`). A change in apps/ui, devices/ or a plugin shows at once - rebuild the `ui` image only to
  ship. Rasbora's `vite.config.mjs` reads `UI_PLUGINS_DIR`, `UI_DEV_PROXY`, `UI_DEV_PORT`.
- The navigator's tab before a person chose one: the first building the person sees (the residential building
  first), else the tree. A tab
  the person clicked is kept (`chosen` in `rasbora.navigator`) and wins. The demo's UI theme - `dark`
  (`DEFAULT_THEME`, the core's AGENTS.md).
- The Dashboard navigator (2026-11-09, `plugins/demo-navigator`, `demo.navigator`, migration 047 - under
  the root's cards, for every role): one component, three modes kept in the browser - a tree with a
  part-of-a-word filter and the 5 recent cards, the zones as strips, a map of the buildings' storeys
  (`maps.js`: places with keys, storeys top first; which card stands at a place -
  by id in the navigator card's `params.places`, migration 113, so a card is renamed freely - 2026-12-31). A storey is a picture of its
  block (iot `images/dashboard/v2` `storey_block()`, scenes `storey-*`) with its hot spots - the rooms'
  floors and the aquariums projected by the same render into a JSON beside it; a hover names a room, a click
  opens its card (an aquarium - its room's `aquarium.dashboard` card). Status dots - the worst of a card's
  own process and everything under it (`useProcessesLiveState`). A new storey: a `storey-*` scene with
  `rooms=` in its cells' order, the webp + JSON into `ui/assets/`, a line in `maps.js`. A card opens
  through the app's router (`useAppNavigate` from core `src/navigation.js`, 2026-11-11), not
  `location.hash` - every card gets a history entry of its own, so Back returns to the place left.
- The header's and the footer's name - `PROJECT_NAME=Rasbora` (demo `.env`, `.env.example`).
- The roles (`migrations/033_demo_roles.sql`, objects by names): Energy
  operator, Heating operator (their plants operated, the Ledger and the
  weather viewed), Aquarium keeper, Owner (everything viewed, no
  simulation), Engineer (everything configured, the simulation, library,
  backups), Administrator (built in). The guest's package - view only, each
  with a link name for the site: Guest - Visitor (`visitor`: the energy, the
  heating, the metal shop, the aquariums and the weather, the Dashboard only - the visitors' start; the
  energy and the heating since 2026-12-23, demo migration 104), Energy operator (`energy`),
  Heating operator (`heating`), Owner (`owner`), Engineer (`engineer` - with
  the simulation), Administrator (`admin` - everything viewed, the Users and
  the Service pages too - a visitor sees the functions; a real system gives
  no one these on view). `035_demo_roles_by_process.sql` (2026-10-28): the
  operators by their processes (a process's row covers the installations it
  uses - Rasbora `access/usage.ts`; the heating operator 63 rows -> 6);
  three more roles and their guest's versions - Lease manager (the Ledger
  operated, the field and the weather viewed; `lease`), Tenant (Unit 2.01 -
  the room operated, its meter viewed; `tenant`), Dispatcher (everything
  viewed, the messages; `dispatcher`); Service on view for the guest's
  engineer. Their pages (`034_demo_role_pages.sql`):
  the operators - Dashboard, AI Assistant, Docs, messages; the keeper and
  the owner - also Library; the engineer - all; the guest's - no messages,
  the Visitor - the Dashboard only (no menu), the guest's engineer / admin -
  every page. `045_demo_staff.sql` (2026-11-06): the Service technician -
  every installation viewed, operated, configured (maintenance,
  calibrations, tests), no simulation, no Service section, no Simulator page;
  its guest's version (`service`); a fictional staff - one person per
  people's role (j.weber energy, l.hoffmann heating, m.schneider aquariums,
  t.becker owner, d.wagner engineer, m.klein service technician - the
  maintenance process acts for him, s.fischer lease, e.yilmaz tenant, k.wolf
  dispatcher); they cannot sign in (a hash bcrypt never matches - the admin
  may set a password in Users). The guest's administrator sees Users
  without e-mails (Rasbora: the guest never gets them).
- The saved states (2027-01-01, `plugins/demo-saves`): 10 states of the system and 6-9 backups of each aquarium, their names and
  dates in `saves.json` ("*" - an aquarium without its own list); written once (the setting `demo.saves`), the seeded
  ones that no longer fit the schema are written again after an update. The states' files - the volume `api-system-stamps`
  (in the nightly backup too).
- The places are made up, from old books (migrations 118-120): Schilda, its addresses and companies; the coordinates - an empty
  forest. Real are only the library's equipment models and the weather's forecast behind the coordinates.
- The service visits (`046_demo_maintenance.sql`, `plugins/demo-maintenance/`
  - the demo's own process kind, 2026-11-06): "Service visits" (System
  group) acts for m.klein (Rasbora "Acts as" - his rights, his name on
  what it records) - Monday and Thursday from 09:00 Europe/Berlin (config
  `visits`), every simulated aquarium: the due water tests (the model's KH /
  NO3 / NH4 / pH at the kits' resolution; GH / NO2 / PO4 / Fe - the last
  test's value or `unmodeled`), the due probe calibrations, the UV lamp /
  cartridges / CO2 cylinder / bio-filter / fertilizer bottles due before
  the next visit (or in a warning), the circulation flow's calibration when
  the control warns it isn't (the control's sweep, after the bio-filter;
  2026-11-07), a new dosing module's calibration (the
  bottles' levels a portion at a time - the next portion once the dosing
  process has recorded the last point, `levelCal.pending` all 0, 2026-11-13 -
  then the pumps, then fertilizer). A probe calibration is recorded as the
  wizard records it (`calibrationData`: each point the probe's reading with a
  small drift and the reference, slope / offset; demo 057 converted the
  earlier bare values). The
  physical part - the aquarium's simulation actions, then the dashboard's
  command. The tests and the calibrations - what runs out before the
  next visit (the aquarium's `services.testIntervals` /
  `calibrationIntervals`), so no reminder waits for a visit. Realistic: `lateShare` of the visits a day late, `leaveShare` of
  the items (never an error) left to the next visit - by the date, the same
  on a restart. A visit - a queue of steps a few a tick (`stepsPerTick`),
  the waits between ticks. Metrics: `lastVisit` (done / left / failed),
  `nextVisit`, `running`; "Acts as" not set - a warning. At the end of a
  visit he looks through the notifications (`readNotifications`,
  2026-11-07): the resolved ones he sees marked read (his name in Logs),
  the active stay unread - the header's counters show what came since the
  last visit; the simulations' are not his (Rasbora: quiet without
  simulation.view). A local test account `claude-test`
  (Administrator) - its password in `demo/.env` (TEST_USER_*; local only).
- The Dashboard's overviews (`036_demo_dashboard_overviews.sql`,
  2026-10-29; Rasbora migration 100 - the cards' three kinds): the
  earlier seeds' block cards ('component' then) converted to avatars (on a
  new database they come in after the core's conversion); an "Overview"
  component under the Energy folder's blocks (`energyField.overview` - the
  Energy Field) and under the Heating folder's (`heatingControl.overview` -
  every heating system together, a mockup).
- The heating systems' storage balanced (`037_demo_heating_tanks.sql`,
  2026-10-29): 30..50 l of buffer per kW of the heat pumps keeps their
  cycles long - "Buffer 7" (800 l) in the hangar, "Buffer 8" (800 l) in the
  workshop, in each system's storage group; a new simulated tank starts at
  its neighbours' average (heating-control); their EdgeX devices -
  `extra-res/devices/heating-tanks-devices.yaml` (by hand; the estate's
  file is generated by `scripts/gen-estate.py`).
- The heating planner (`038_demo_heating_planner.sql`, 2026-10-29; Rasbora
  heating-planner P1): "Heating Planner" on the Energy Ledger for every
  heating system; each heating follows it (`plannerProcessId`), the Ledger
  takes its planned electricity (`heatingPlannerProcessId`); the defaults
  (0.5 K comfort margin, 60 % modulation).
- The heating plan's card (`039_demo_heating_plan_card.sql`, 2026-10-29): the
  `heatingPlanner.plan` avatar "Plan" after the systems in the Heating folder;
  every role with a heating's row views the planner too.
- The plan's strategies (`040_demo_heating_planner_control.sql`, 2026-10-29): a
  role that operates a heating (control) controls the planner too - it
  switches the plan's strategy.
- The heating planner's AI (`041_demo_heating_plan_ai.sql`, 2026-10-29): its
  assistant (Config / Control: Confirm) and its Heating Plan from 06:30
  every 2 hours (after the Ledger's Day Plan); its Summary on the plan's page.
- The overviews untitled (`042_demo_overviews_untitled.sql`, 2026-10-30): the
  Energy and the Heating folders' overview cards - their frame's `title` off.
- The weather's scene on the width (`043_demo_weather_scene_width.sql`,
  2026-10-30): the Weather cards open on the visible width (the scene is a
  page to scroll), not shrunk into the height.
- The System pages on the width (`044_demo_system_pages_width.sql`,
  2026-11-01): the nodes' list opens on the visible width, as the
  processes and the logs - edge to edge, no frame (Rasbora `dc-page`).
- The visitors - the core's guest (2026-10-27; Rasbora AGENTS.md "The
  guest"; no `DEMO_*` any more), switched on by
  `migrations/032_demo_guest.sql`: every visitor - a guest session of their
  own (read only - the guest role); the admin signs in at `/#/login` or the
  menu's "Sign in". The AI for visitors - reading tools only, 50 000 tokens
  a day for all (the guest account's limit); their conversations public
  (every visitor reads all, continues their own), kept a day, off-topic
  ones dropped; logs kept `LOG_RETENTION_DAYS`, raw samples
  `SAMPLES_RETENTION_DAYS`. A site link may open a role of the guest -
  `?account=<the role's link name>` (Users -> Roles; none set yet).
- `migrations/` (after the aquarium's; by names / `seed_key`, never ids):
  `001_demo_fleet` - three aquariums kept (Planted Tank, Community Tank,
  Betta Bowl), the rest of the aquarium's fleet and its control node
  removed; `002_demo_light_profile` - the main light's daily profile "Demo
  Day" (its own curve - the "Natural Day" shape scaled to the demo
  light's 20 W channels, so no period clips a channel - and the periods
  Moonlight / Sunrise / Sunny Day / Sunset); `003_demo_light_on` - the
  light on, 600 Wh a day; `004_demo_dashboard` - the Dashboard cards (the
  three aquariums, the light, the weather, the resources, a System folder);
  `005_demo_planted_tank_wide` - Planted Tank opens fit-width (the site's
  hero frame); `006_demo_ai_assistants` - the AI assistants (the whole
  system, Planted Tank, the light) on the default AI connection;
  `007_demo_all_simulated` - every node simulated (no hardware - else the
  light's simulation idles and every channel reports 0 W);
  `008_demo_weather_forecast` - the weather's forecast location (Kassel,
  provisional) - the simulated weather node follows a real forecast;
  `009_demo_grid_connection` - the grid meter (node `grid-meter-01`, 7
  devices - `extra-res/devices/grid-meter-devices.yaml`) and the
  energy-grid process "Grid Connection" (dynamic tariff on DE-LU day-ahead
  prices, direct marketing, Europe/Berlin); `010_demo_energy_field` -
  the Energy Field: 37 nodes (Field 1 - 14 PV blocks of 12 kWp + 3
  ANTARIS 6.5 kW, Field 2 - 8 blocks + 1 ANTARIS 3.5 kW, Workshop roof - 6
  blocks; 4 battery units 67 kWh / 60 kW; the site consumption 35 kW base,
  150 kW weekday peak, 55 kW weekend), 154 devices
  (`extra-res/devices/energy-field-devices.yaml`), the energy-field process
  "Energy Field" (Auto, reserve 20 %), the grid limits 250 / 300 kW -
  generated by `scripts/gen-energy-field.py` (the layout at its top; edit
  there, never the outputs); `011_demo_energy_card` - the Dashboard card
  "Energy" (the scene, the "summary" picture) after the main light;
  `012_demo_wind_turbines` - the four turbines become Northern Power
  NPS 100C-24 (95 kW, hub 37 m - the ANTARIS were next to nothing beside
  the PV), the grid export limit 450 kW (the same nodes and devices);
  `013_demo_heating` - heating / cooling: 15 nodes (4 heat pumps - Vaillant
  aroTHERM plus 12 kW, in "Hangar Main Group" 3 / "Hangar Additional" 1; 2
  buffer tanks 800 l "Technical room"; 9 fan coils - Daikin FWT, "Offices"
  5 / "Workshop and meeting rooms" 4), 91 devices
  (`extra-res/devices/heating-devices.yaml`), the heating-control process
  "Heating" (auto) and the Energy Field's `loadProcessIds` - generated by
  `scripts/gen-heating.py`; `014_demo_heating_card` - the Dashboard card
  "Heating" after "Energy"; `015_demo_node_details` - the units' models
  (the turbines NPS 100C-24) and positions on the map around the site
  (Kassel's industrial park, the fields by it; the fan coils indoors - no
  map); `016_demo_heating_rooms` - each room its own heat loss, capacity
  and gains (the meeting room and the lab 22 C); `017_demo_energy_ledger` -
  the energy-ledger process "Energy Ledger" (field, grid, heating) and its
  Dashboard card after "Heating"; `018_demo_field_follows_plan` - the
  field's Auto follows the ledger's plan; `019_demo_ledger_strategies` -
  the strategy "least cost", selection "propose", the peak limit 170 kW;
  the heating follows the ledger's signal; `020_demo_ledger_daily_report` -
  the AI assistant on the energy / heating instances (the default
  connection, Config / Control - Confirm), the ledger's Daily Report every
  day at 07:00 (the stack's TZ), Field 1 PV 07 "soiled" (simulated, 78 %)
  for the report to find; `021_demo_aquariums_renamed` - Planted Tank ->
  "Planted Aquascape" 800 l (the lobby), Community Tank -> "Cichlid Tank"
  450 l (the meeting room), Betta Bowl -> "Calm Tank" 250 l (the break
  room) - the nodes, processes, cards, the equipment sized to the volume;
  `022_demo_dashboard_tree` - the Dashboard as a tree: by subject (Energy -
  the scene, the ledger, the weather; Heating; Aquariums) and by place
  (Premises: Office building - the light, the heating, the three
  aquariums; Hangar - the heating; Field - the energy, the weather), a unit
  reached either way (a card per place, the same process); System with the
  resource monitor; `023_demo_premises` (generated by
  `scripts/gen-premises.py`) - the buildings are icons leading to their
  rooms (Office building: Lobby, Office rooms 21-25, Meeting room, Workshop
  office, Lab, Break room; Hangar: Hangar hall, Technical room - the
  heating plant), a room shows its climate (`heatingControl.room`), its
  electricity (`energyField.meter` - 12 power-meter nodes, the field's
  sub-meters, `extra-res/devices/premises-meter-devices.yaml`), its
  aquarium and light; the weather card at the root; `024_demo_buildings`
  (`scripts/gen-buildings.py`) - a heating system per building ("Office
  building heating", "Hangar heating" with four hall heaters), a meter per
  building (the rooms' meters summed, `of`).
- The estate (2026-10-23): `025_demo_estate` (`scripts/gen-estate.py`) -
  the owner's four buildings, each its own heating system and meter: the
  owner's house (private - "House heating": heat pump 08, buffer 4, a fan
  coil per heated room on two floors; one meter; the planted tank with the
  main light in the kitchen-living room, the calm tank in the study), the
  office building (floor 1 - Reception with the discus tank, Facility
  staff, Accounting, Technical department - one meter; floors 2-3 - Unit
  2.01-3.06 let, each its meter and fan coil; heat pumps 04-07, buffers
  2-3), the commercial workshop ("Workshop heating": heat pumps 09-13,
  buffers 5-6, six hall heaters; one meter), the hangar (its heaters "Hall
  heater 1-4"); the halls' heaters - the Kampmann TOP model; the office
  building's former rooms' nodes renamed into the new rooms (history
  kept); the Dashboard - Heating a card per system, Premises a building ->
  floors -> rooms. `026_demo_cost_accounts` (the same script) - the
  ledger's cost accounts: the house private, floor 1 / the workshop / the
  hangar business, each unit a tenant (its meter and its fan coil's heat -
  what to re-bill). `027_demo_planted_light` - the planted tank's light
  powerful: seven 60 W channels, 1800 Wh a day. `028_demo_cichlid_light`
  (`scripts/gen-discus-light.py`; the aquarium's migration 045 - every
  light its own library) - the cichlid tank's own 3-channel light (White,
  Blue, Red - 40 W, no plant; 700 Wh a day): its light node (the tank's
  child) and panel, their devices
  (`extra-res/devices/cichlid-light-devices.yaml`), "Cichlid Tank Light"
  and its simulation, its library (Default, Daylight, Sunrise, Sunset,
  Moonlight; the curve and the day profile "Cichlid Day"), its card in the
  reception; `029_demo_cichlid_curve` - its curve halved (peak 50 W - the
  Daylight white share within its 40 W channel, no conflict).
  `105_demo_discus_tank` (2026-12-27) - Cichlid Tank -> "Discus Tank" (its photo is the author's own discus tank):
  the nodes, processes, cards, the light's devices with their EdgeX names (`discus-light-*`), the curve and the
  profile "Discus Day". The generator is `scripts/gen-discus-light.py` now (028 keeps the old names, 105 renames),
  the devices - `extra-res/devices/discus-light-devices.yaml`. EdgeX kept the 13 `cichlid-light-*` registrations:
  removed by hand from core-metadata (`DELETE /api/v3/device/name/<name>`) after the device-service took the new ones.
  `106_demo_discus_temperature` - that tank held at 29 C (the heater 28.8 / 29.2, the temperature's zones
  26 / 27.5 / 30.5 / 32). `deploy.sh` restarts the device-service too when `extra-res` changed.
- Later (after the first release and the hosting - the user, 2026-10-23):
  the workshop's business - powder coating with sheet-metal work: a
  compressor room (two screw compressors, one with a VFD, a 2-3 m3
  receiver as the pressure store, leak tests), the compressors' heat
  recovered into a tank (the hall, the pretreatment bath), the curing oven
  (180-200 C, pre-heated by tariff / PV), the spray booth's ventilation
  (VFD by mode), peak shaving; as new processes.
- The demo shows its units as if real to visitors - the guest role has no
  `simulation.view` (no simulation tint / badges); the admin sees them.
- The AI: `.env` `OPENAI_API_KEY` / `OPENAI_MODEL` - imported as the default
  connection at the api's start while there is none (kept in `.env`, so a
  recreated database gets it again).
- The showcase conversations - real ones, shared: the admin signs in
  (`/#/login`, or the visitor's menu "Sign in"), talks to the assistants and
  shares a conversation with the star (core `ai.share`); visitors read them,
  start their own. They live in the database, not in migrations - on a new
  database (the VPS) made again the same way. Now: "Installation status",
  "Planted Tank health", "Today's light plan".
- The demo database is disposable: recreating its volume
  (`rasbora-demo_postgres-data`) replays every migration. Known: on that
  first start a few `POST /series/declare` 500s - the orchestrator ticks the
  aquarium's seeded processes before `001` removes them; they stop by
  themselves.
- The Energy Ledger's past (2026-10-25): `make seed-ledger-history`
  (`DAYS` 90) - once on a running stack (a new database too): the days
  before the recorded ones simulated with the platform's own models
  (`scripts/seed-ledger-history.ts` + its input query): Kassel's season,
  clouds / wind / temperature following day to day, Hesse's holidays as
  days off, the prices' and the consumption's shapes from the demo's own
  samples, the forecast's errors, the batteries planned by the ledger's
  optimiser and run on the real day; each day's record (marked `seeded`),
  its samples and its review - the Journal, the reviews and the similar
  days get their history; each seeded day's cost accounts scaled from a
  recorded day of its kind (the Tenants view). Recorded days are never
  touched; deterministic per date; `RESEED=1` makes the seeded days again.
- The demo's past, all of it (2026-11-06): `make seed-demo-history` (the
  Ledger's above, then `scripts/seed-demo-history.ts` + its input query) -
  DAYS (90) before the first recorded aquarium sample: every aquarium-control
  series played from its own recorded day (a 15-minute time-of-day profile,
  its spread, a slow day-to-day wander; a few-valued one - a day's quantile,
  so a heater / the UV keep a schedule; logged on change - only changes),
  the fertilizer bottles and the filter cartridges as a sawtooth (used at
  the configured rate, refilled / replaced on a visit), the counters and
  the dosing pumps not played; the service visits' tests and calibrations
  (plugins/demo-maintenance's calendar and rules - its exports; the values
  from the played series / the simulation's water), by m.klein. Raw samples
  on the grid, then the hourly / daily aggregates refreshed over the window
  (older than `SAMPLES_RETENTION_DAYS` only they stay). Once - the marker
  `system_settings` 'demo.history' (the window); `RESEED=1` - the window
  made again. On the server - `deploy/scripts/seed-history.sh` (both seeds
  in a node container, no Node on the host; ops MCP `ops_seed_history`), run
  after a deploy: an aquarium model older than 2026-11-06 would take the
  seeded tests as the water now. Migrations `030` (the holidays' calendar DE-HE), `031` (the AI's
  Day Plan from 06:00 every 2 hours).

## 9. Status

- 2026-10-17: the repo prepared; the design chosen (logo 01, home B); the
  skeleton of all sections in four languages (A3). Next: the demo project
  (`demo/` here - a Rasbora target project, the aquarium as a
  dependency), the screenshots pipeline (A4), the deploy (A5).
- 2026-10-19: the demo (`demo/`, section 8) runs locally - three
  aquariums, the light on its daily profile, the AI with three showcase
  conversations; the screenshots taken from it (A4). Next: the deploy (A5),
  videos.

## Production deployment (2026-10-21)

`deploy/` - one server (any KVM VPS with Ubuntu 24.04; 4 vCPU / 8 GB, chosen 2026-11-01) runs the site and
the demo behind Caddy (HTTPS, automatic certificates; the only thing on the
host's ports): `docker-compose.prod.yml` (the demo compose's production
override - no host ports, restart unless-stopped, the caddy service),
`Caddyfile` (the site's static build, `www` redirect, the demo -> `ui:80`),
`deploy.env.example` (repositories, branches, domains, backups),
`scripts/server-setup.sh` (once, root: updates, ufw, fail2ban, swap,
Docker with log rotation, the `nexus` user, the GitHub deploy key),
`scripts/make-env.sh` (`demo/.env` - secrets generated, production
values; on an existing `.env` it appends the settings `.env.example` gained),
`scripts/deploy.sh` (each deployment: the three repositories to their
branches - re-run as its new version when the sync changed it, the site
built in a node container with `.env.example` and the server's `.env` - into `dist-next/` (`SITE_OUT_DIR`), then synced into the served `dist/` (rsync: the assets, then the pages, the old files deleted last - no page missing while the site builds; 2026-12-22)
(the public values), the stack built and started; the api and the
orchestrator restarted when the deploy changed what they mount - the
aquarium's / the demo's plugins, migrations, resources - the images don't
change with them, 2026-11-06), `scripts/backup.sh` (nightly: the demo's database and media, 14
days). The steps - `deploy/README.md`. Per server in `demo/.env` (2026-11-06,
the server's load - iot `PERF_PROD_2026-11-05.md`): `ORCHESTRATOR_TICK_CONCURRENCY`,
`API_NODE_OPTIONS` / `ORCHESTRATOR_NODE_OPTIONS` (the GC's young generation);
EdgeX core-data stores no events (`WRITABLE_PERSISTDATA=false`).


## The aquarium pages (2026-11-01)

`/solutions/aquarium/` (`views/Aquarium.astro`) and one page per service
`/solutions/aquarium/<slug>/` (`views/AquariumDirection.astro`; 12 slugs:
circulation, filtration, heating, aeration, water-change, co2, fertilizers,
water-quality, uv, light, safety, maintenance) - a showcase for
aquarium-equipment makers (the user). Sections: maximum automation with the
AI (modules, functions, AI, how it is built), the light (the article -
`components/LightStory.astro`, its text still `ui.ts`
solutions.aquarium.story / chart / how), a year of autonomy, the services,
the offer to makers. **No Live / Partly / Planned statuses** here or in the
light texts (the user): the site tells what the system provides and
develops; concepts are named as concepts. Texts: `src/i18n/aquarium/`
(`types.ts`, `en.ts`, `uk.ts`; es / de fall back to English until
translated - `index.ts`), facts from rasbora-aquarium AGENTS.md.
Solutions' aquarium section is a summary linking there; Home's aquarium
card goes to the page.
- The release's shape (2026-12-13, the user): the light section leads with the innovation - three theses
  (`aquarium.light.theses`) beside `LightDayChart`, then every light article; the long story is its own page
  `/solutions/aquarium/light-dose/` (`views/AquariumLightDose.astro`, `LightStory bare` - the page's head shows the
  title). The makers' page `/solutions/aquarium/for-makers/` - "The two audience pages"
  below (`partners` keeps its head and the links' words);
  the aquarium page keeps one line to it (`#partners`), Solutions, the
  hardware hub and the light page's "Why this light is different" link there; the dark makers band under every
  article page is gone (the articles are for everyone). The biofilter calculator gives the filter's working volume
  (media x2 for the months between cleanings, a prefilter stage, baskets 75 % full, a moving bed 50 %). The system
  page's cards: Circulation -> `circulation#choosing-the-pump` (a crop of the filters' scheme,
  `aq-scheme-circulation`), the CO2 station's card added.
- Phones and the reading order (2026-12-13): every aquarium page ends with the previous / the next one
  (`.pager`, `rel="prev|next"`) in the side list's order across its groups - the build, the light's articles, the
  guide, the services, the calibrations (28 pages); a link at a page's end that repeated the pager was removed. On
  a phone the side list comes after the article; the system page's part cards two in a row, a full scheme's
  legend in two columns; the CO2 station calculator's scheme fits the width. The large pictures' alt texts - one
  dictionary `i18n/picAlts.ts` (four languages; the pictures in cards - `i18n/cardAlts.ts` by the file's name, a missing one stops the build; only the flags
  keep alt=""); the titles for the search of pages with a one-word name - `i18n/seoTitles.ts`. SEO
  before indexing: the makers' page's head title `partners.seoTitle`, the legal pages' own descriptions
  (`views/Legal.astro`).
- Second round (2026-11-01): the calibration pages (`calibration`,
  `calibration-probes / -flow / -bottles / -pumps / -cross-checks`), the
  light setup guide (`light-setup`, group "guide" - first in the side nav),
  "In the interface" / "Setting it up" sections with the demo's popups on
  the service pages. Texts: `src/i18n/aquarium/more-en.ts`, `more-uk.ts`
  (`AqMore`: pages + `extra` sections by slug, merged by `index.ts`). The
  cross-checks with external instruments are a concept the user asked to
  show (not in the Calibration tab yet - the page says so, 2027-01-02).
- The site's own pictures on the aquarium pages (2026-12-10, the user's system article): `AqSection.figure`
  (`pic` - `src/assets/pictures/aquarium/<pic>.png`, published first to `ne-development/images/current/tech/aquarium/`;
  `layout` "full" - a detailed scheme above the text, fitting the width on a phone and a tablet too (2026-12-13; it
  was 720 px with a sideways scroll up to a 700 px screen), a tap opening the full size; "side" - a tall picture
  floated beside the text; `legend` - the scheme's numbers, named by `i18n/aquarium/equipment.ts`, the user's
  numbering of aquarium-equipment.png 1-48, 3 and 9 twice on purpose) and `AqSection.stub` - a calculator still to
  come (`stubLabel`; none left since 2026-12-12). A missing picture fails the build.
- The aquarium calculators (2026-12-12, in place of the stubs): `AqSection.calc` "pipe" (water-path), "bio"
  (filtration), "pump" (circulation) - `components/AqCalc.astro`, models `lib/aqCalcs.ts` (Darcy-Weisbach /
  Swamee-Jain in PVC-U PN16, typical fittings' K, discharge <= 1.5 m/s, intake <= 1.0 m/s with an NPSH margin; TAN
  from the feed's protein, a conservative nitrification rate and media surface, safety x2; the pump's parabola from
  the box against the loop's k Q^2), labels `i18n/aquarium/calcs.ts` (4 languages, units included). Their sources -
  `sources.ts` (Engineering ToolBox, SRAC 453).
- Section anchors and the legend's links (2026-12-11): every section of an aquarium page has `id` = the slug of its
  English title (one anchor for all languages - the pages share their sections' order; a language whose section count
  differs from English fails the build). A legend name links to where that position is explained best
  (`EQUIPMENT_LINKS` in `equipment.ts`, "<page>#<anchor>"; a link to a missing page / section fails the build); the
  number is bold black, the name a link. Renaming an English section title changes its anchor - update the map.
- `AqDirection.seoTitle` (2026-12-11): the head's / og title for a page whose own title is too long for the search
  results (the system page's "Designing and building ...: approaches, problems, solutions" - ~100 characters); used
  as is, " - Rasbora" added, under 65 with it. The H1 keeps the full title.
- The aquarium main page (2026-12-11): the physical build's pages (`BUILD_SLUGS` in `i18n/aquarium/index.ts` - the
  system overview, the year of autonomy, the `build-*` pages) are their own block "How the system is built" at the
  end of #automation: the overview as a wide card with its 3D render (`aq-system-3d.png`, picture wider than the
  text), the others as cards; the light section lists only the other articles. Card grids stretch (equal heights).
  The Solutions page's aquarium block: the overview with the 3D render and the light with `LightDayChart`.
- The year-of-autonomy article (`i18n/aquarium/autonomy.ts`, slug `autonomy`, 2026-12-11) - the main page's
  #autonomy block grown into a page; its figures are parts of the scheme (`aq-autonomy-*.png`, crops of
  `aquarium-equipment.png`) and the site's islands. A figure's `pic` may name a shared `pictures/*.png` too
  (AquariumDirection's PICS; the aquarium folder wins on the same name).
- The CO2 generation station article (`i18n/aquarium/co2-station.ts`, slug `co2-generator-station`, 2026-12-12; the
  user's notes `ne-development/content-notices/CO2 generator.txt`) - placed after `co2-system` (index.ts `withAfter`),
  in `BUILD_SLUGS`. The model behind every number of its text, its volume chart (`components/Co2VolumeChart.astro`)
  and its calculator (`components/Co2StationCalc.astro`, the scheme drawn as an SVG string so the server's first
  render and the browser share it) is `lib/co2Station.ts`: real-gas CO2 density (virial), the reaction unit with a
  15 % acid excess, the storage filled session by session without a compressor (each session ends at the storage's
  pressure; what stays in the generators is lost on venting). AqSection gained `warning` (a red box), `calc`,
  `demo` (links into the live demo - `lib/demo.ts` targets, `calmTank` / `discusTank` (then `cichlidTank`) added) and the `co2-volume`
  chart; AqFigure gained `items` - a picture's own numbering whose entries lead to sections of the same page
  (checked at build). A tall `full` figure is capped at 560 px.
  AqSection `gallery` - cut-out photos in a row with a caption (the light node's prototype on the light page's
  "Equipment and connection", `light-node-prototype-*.png`).
- The equipment overview `/solutions/aquarium/system/` (2026-12-10; `i18n/aquarium/system.ts`, all four languages,
  first of the articles; the main page's first hero link `systemLabel`): the short "where the system starts" above the scheme, under it the principles of building it (2026-12-30, `partsGrid` - cards; which configuration suits which type of tank and goal, with the `matrix` table - `camera-and-nodes#choosing-the-set-for-a-tank`), the scheme with the legend 1-48, the order
  of the processes, the layout's rules (branches from the top, the drain 6 from below, no air locks), the optional
  parts, links to the service pages by number ranges.
- Stage 3 of the system article (2026-12-10; `i18n/aquarium/build-en.ts`, English first): new articles `water-path`,
  `co2-system`, `camera-and-nodes` (right after `system`) and sections added to the service pages (`extra` - water-quality,
  filtration, heating, fertilizers, aeration, co2, light), joined by `withBuild`
  in `index.ts`. A page not yet written in a language is the English one in its place (`withEnglishPages`) - the
  addresses and links the same everywhere; the other languages - stage 5. `AqStub.label` - a box that is not a calculator.
- The articles' 3D pictures (2027-01-02, `rain`, `water-path`, `camera-and-nodes`): one file for the four languages, `i18n/aquarium/pictures.ts` -
  `HERO_PICS` (beside the title, by slug), `SECTION_PICS` ("<page>#<English anchor>"; "beside" - floated next to the text, the sides in turn,
  "full" - across), `PART_PICS` (over a section's parts, in their order; a picture of a card also needs its alt in `i18n/cardAlts.ts`); a key without its section fails the build. The files - `.webp` in
  `pictures/aquarium/`. The three texts were rewritten shorter the same day. The six calibration pages - the same way, in `more-*.ts` (pictures `cl-*`).
  In Ukrainian a node is "вузол", never "нода".
- Circulation, water change, safety and UV (2027-01-02): each page whole in `i18n/aquarium/services-{en,uk,de,es}.ts` (no longer
  spread over the base / more / build files), pictures in `pictures.ts` (`cr-*`, `wc-*`, `sf-*`, `uv-*`; a section's `legend`
  there too). The safety rules as the shared `matrix` table - keep it equal to the plugin's `safety.ts`. The leak sensor's
  rule and the conditioner by the liters came into the software the same day (rasbora-aquarium AGENTS.md); in the demo -
  Malawi Cichlids' fifth pump (migration 122).
- Stage 5 (2026-12-10): `build-uk.ts` / `build-de.ts` / `build-es.ts` - the same pages and sections, uk / de written as
  originals; `withEnglishPages` stays as a guard only. A figure with words (the drop checkers) has a picture per language
  (`aq-co2-checkers-<lang>`, labels added by `images/dashboard/v2/aq_checker_labels.sh`).
- The popups' screenshots - the guide's set (`../rasbora/docs/guide/
  _screens/screens.json`, frames `aq-*`, taken by
  `scripts/capture-docs-screens.mjs` as the test account, synced by
  `sync-docs.mjs`). The capture script's frames may have `steps` (click /
  js / wait in order - the Service popup opens by its icon button, then a
  tab) and `clipLast` (crop to the topmost popup). The demo has no
  week / month / year light profiles yet - no frames for those tabs.
- The home hero's side screens (2026-11-01, the user's images/first-left.png /
  first-right.png): `hero-energy` (the energy field's generation, scrolled
  to "The plant today") and `hero-aquarium` (Planted Aquascape) - 1080 wide,
  3:4, the sidebar closed (the frame's step clicks `.header-toggler`), dark.

## AI under control (`/ai-control/`, 2026-12-28)

How the AI assistant's access to the equipment is limited: three principles, seven layers (a picture | text each), one
advice's way through them, how to start, what it doesn't guarantee, sources. `views/AiControl.astro` over the shared
`components/StepsPage.astro` (its content's shape - `i18n/steps-page.ts`; `/learning-from-data/` uses it too), texts
`i18n/ai-control/`, pictures `assets/pictures/ai-control/` (the library's `tech/ai-control`; renders `aic-*`). The
numbers are the code's - a change there changes the page: the proposals' expiry (Rasbora `AI_PROPOSAL_*`), the
aquarium's config rules (`controlConfig.ts`, `co2Config.ts`, `dosingConfig.ts`), the CO2 lease (60 s) and its process'
tick (2 s). The anchors are the layers' ids - don't rename them. Linked from Home, Platform (06), Integrations,
`/architectures/network-security/#rights`, the footer.

## Learning from its own data (`/learning-from-data/`, 2026-12-29)

What the Home block of the same name tells in full: three principles, one loop in seven steps (record, forecast, review,
notes, similar, plan, reads - the ids are the anchors, don't rename), the same idea outside the energy (`also`), three
real days of the demo, how to start, the limits, sources. `views/Learning.astro` over `components/StepsPage.astro`, texts
`i18n/learning/`, pictures `assets/pictures/learning/` (the library's `tech/learning`; renders `lrn-*`). The numbers are
the code's - a change there changes the page: Rasbora `energy-ledger/learning.ts` (four weeks, the factors 0.5..1.5),
`similar.ts` (5 days, at least 3, half the weight, 365 days back), `review.ts` / `minGainEur` (1 EUR), the hourly re-plan;
the aquarium's `cloggingPerDay` and `co2.ts`. The three days - the demo's `ledger_days` 22, 25 and 28 December 2026 (not the 24th: its
plan was made over overlapping price slots, fixed in Rasbora 2026-12-29). The `check` table (bigger batteries) - 55 days
of `ledger_samples` (5 Nov - 28 Dec) through Rasbora's own `optimise()`, less a fifth for the forecasts' errors, 430 EUR
per kWh; its last column - the calculator's workshop.
Linked from Home, Platform (05), the footer, llms.txt.

## The energy system's calculator (`/energy-sizing/`, 2026-12-29)

How much sun, wind and storage a site needs. First the intro (`#system`): the parts, how their sizes work on the money, the
design and the use as two halves. Then the calculator: the consumption, the grid (tariff, limits, the demand charge), the panels,
the turbines and the batteries by count and power; one element's size is the chart's axis - what it saves a month against
what it costs a month. `views/EnergySizing.astro` (in `CalcPage.astro`), `components/EnergyCalc.astro`, the method `data/energy-sizing.ts` (dynamic
programming like the Energy Ledger's plan, hourly, in the browser; `ACHIEVED` 0.8 - the forecasts' errors on the demo's
log), the chart `lib/sizing-chart.ts` (the same string at the build and in the browser), texts `i18n/sizing/`, the picture
`assets/pictures/sizing/` (render `siz-curves`). The year - `public/data/energy-year.json`: 364 days from Monday
29.12.2025, hourly: the DE-LU day-ahead price (SMARD), W per kWp and the wind at 100 m (Open-Meteo, Kassel; panels south
30 deg, 0.85 of the irradiance less the heat). A change of a preset or the method may break what the texts say (the demo's
batteries, the 37 m turbines, the fixed price) - check them. Linked from `/learning-from-data/#check`, the block-links, llms.txt.

## The block-links (`components/LinkBlocks.astro`, 2026-12-29)

What to link to - `../ne-development/link-map.md` (the pages and anchors by topic and value): the most exact anchor, our own pages
before the guide, at most three blocks in a row (2026-12-30: 12 more keys, on every topic page).

The topic pages (protocols, architectures, AI control, learning, the two calculators) are offered by block-links with an
icon where a text leads to them - every footer column stays at four one-line links at most (the user, 2027-01-01; "Developers" itself links to `/engineers/`). Texts and
paths - `i18n/link-blocks.ts`. In: the home (energy), `/platform/` (`BLOCKS` by the layer), `/solutions/` and
`/solutions/energy-costs/`, the factory's economics, the slow processes, the calculators and the steps pages (`related`). A
new topic page: a key there and its places, not a footer link.

## The heating planned ahead (`/heating-planning/`, 2026-12-29)

A thermostat and a timetable against a plan, then a calculator: the rooms, the grid, the sun, the heat pumps, the tanks. The
same equipment run four ways (one temperature, a timetable, the planner's Comfort and Least cost) and the size of the tanks /
pumps / panels as the chart's axis. `views/HeatingPlanning.astro`, `components/HeatCalc.astro`, the method
`data/heating-sizing.ts` - Rasbora's heating-planner (its COP, its store: the rooms' margin under the tanks), hourly, no
starts or units; the saving less a fifth. Texts `i18n/heating/`, the picture `assets/pictures/sizing/heating.webp` (render
`heat-plan`). It uses `energy-year.json` with its `temp` (0.1 C, Open-Meteo). The texts quote the office preset (6 %, 0.5 K
1 -> 6 %, 2 K 12 %, 55 / 30 C, six pumps instead of eight) - a change of it or of the method: check them. The planner has no
weekly timetable per room (working hours, holidays, closed rooms by a note) - the page says so.

Pictures (2027-01-02): `calc-*` on the system's six cards (the heading names them, `alt=""`), `heat-two` / `siz-two` over the two
halves, `heat-*` / `siz-*` on the four "what decides" cards (`alt` in the texts) - they show what the texts claim, change both together.

Shared by both calculators: `components/CalcPage.astro` (the page round the calculator, texts `i18n/calc-page.ts`),
`styles/calc.css`, `lib/sizing-chart.ts` (the chart and its hover). The home page's heating card leads here, its aquarium card -
to `/solutions/aquarium/#light`, the energy card also - to `/energy-sizing/`.

## Notifications and the aquarium park on the site (2027-01-01)

- The channels' table stands in two places - `/integrations/#notifications` (`src/i18n/integrations/*` `notify`) and the guide's
  `platform/notifications.md` (the core): a new channel in the core goes into both, 4 languages.
- The park: `src/i18n/aquarium/park.ts` (the owner's words and, in `makers`, the equipment maker's), the block
  `components/AquariumPark.astro` - `/solutions/aquarium/#park`, `/solutions/aquarium/for-makers/#park`, and a slide of the PDF. The
  report's format (a controller of any make) - the core's `docs/LINK.md` on GitHub (`PARK_FORMAT`).
- `/architectures/multisite/#link` - the same link as architecture; its "Not yet" says what is not there.

## The two audience pages and their presentations (2026-12-27 - 12-28)

The offer to companies as two pages, each also a PDF:

- `/solutions/aquarium/for-makers/` - aquarium equipment makers (`components/MakersPage.astro`, texts
  `i18n/aquarium/makers/`): a feature in a device, shared control, a modular line, AI, the build's scheme, status.
- `/your-equipment/for-renovators/` - companies that restore used machines and sell them
  (`components/RenovatorsPage.astro`, texts `i18n/renovators/`; the example - a 15 kW screw compressor, its prices as on
  `/your-equipment/`): the gain, the kit, three levels, machines, AI, the pilot, safety with Regulation (EU) 2023/1230.
- Both say what is live, a prototype, simulated or not there yet - keep it true. Section anchors are linked from
  letters and the PDFs - don't rename them.
- `components/ArchitectureScheme.astro` - the installations with their nodes and devices on lines (`floors`:
  the aquarium's by default, `lib/renovatorFloors.ts`).
- `lib/deckLinks.ts` - every link of a page by position; the slides use the same list (a link changed - reprint).
- **The PDFs**: `src/pages/slides/[lang]/[deck].astro` (dev server only, no such pages in the build) with
  `SlidesMakers` / `SlidesRenovators` and `styles/slides.css` - the pages' own texts on 1920 x 1080 slides.
  `npm run presentations [-- uk ...]` prints them to `public/presentations/` (`PRESENTATIONS_DEV_URL`,
  `CAPTURE_CHROME_BIN`). Run it after any change of these texts, pictures or links and commit the PDFs.
  `DownloadDeck.astro` shows the button with the file's size.
- Linked from: the footer (`i18n/companies.ts`), Hardware, a compact row of four on Home under "What Rasbora is"
  (`CompanyCards.astro`, 2026-12-29; not on Solutions - the platform comes first), `/your-equipment/` and the aquarium pages.
- **A topic page before the demo** (2026-12-29, the user): Home's cards of the heating and the aquarium lead to their topic
  pages (`/heating-planning/`, `/solutions/aquarium/`), the demo's button is there (`CalcPage` `demo`).
- `/engineers/` (2026-12-30) - for integrators and engineers: `views/Engineers.astro`, texts `i18n/engineers/`, the code samples,
  commands and code links `data/engineers.ts` (keep them in step with the core), schemes `components/engineers/`. The companies' card and
  the footer lead here; `/engineers/data-flow/` - the exchange in schemes (`views/DataFlow.astro`, `i18n/data-flow/`; a sequence scheme - `Sequence.astro`,
  its steps - `data/data-flow.ts`). `/architectures/` - from Capabilities, Integrations, Your equipment (`LinkBlocks`).
- **The base style of a scheme** (the user, 2026-12-30) - `components/architectures/SystemStack.astro` + `fig.css`: a bold label and one
  muted line in a box, teal - the platform / values, amber - one's own / commands, a dashed frame - one computer.
- `/processes/` (2026-12-29) - the technical page of the control logic: `views/Processes.astro`, texts `i18n/processes/`, the
  Library's kinds, the tasks' links and the code sample `data/processes.ts`, the tick's scheme `ProcessTick.astro`. A new
  process kind in the core's Library - add it there and correct "20" (`facts`, llms.txt).
  `#tempo` (2027-01-02) - the tick as a setting (0.5 - 5 s), with the measured table `data/fast-control.ts` `TEMPO` (the local demo at
  each tick: the `tick load` log line, the CPU time over 60 s of the API, the orchestrator, postgres, redis, rabbitmq, the device-service and the messaging-gateway together).
- `/processes/fast-control/` (2027-01-02, the user) - faster than the tick: a process on an event, the loop in a node / a PLC / a service of
  its own; `views/FastControl.astro`, `i18n/fast-control/`, `FastScheme.astro`, samples, jitter and sources `data/fast-control.ts`. Its live example is the
  oven's PLC (`demo/openplc/oven_control.st` - the register table and the sample are its; keep them in step). Not claimed: a ready fast
  service, a service key narrower than SERVICE_API_TOKEN (the API has none). Pictures `fast-*`, `proc-tempo` (PICTURES.md).
- `/architectures/` (the hub, 2026-12-29) - first the engineering part: `i18n/architectures/hub-extra.ts` (the scheme
  `SystemStack.astro`, six properties, the failures, the figures, the first steps), then the roles, sizes, security. The figures
  are dated measurements of the orchestrator's `tick load` log lines (demo server, laptop): re-measure them together, with the date;
  one table for the server, the laptop and a Raspberry Pi 4, all measured (iot PERF_PROD_2026-11-05.md, 2026-12-29); block #raspberry-pi - the Pi 4 runs the whole demo. The set times come from the core's config and the control-node's firmware.
- `/architectures/standalone/` - its added blocks (examples, the local AI, the hardware) `i18n/architectures/standalone-extra.ts`,
  joined in `index.ts`. The accelerators (AI HAT+, HAT+ 2, Jetson) were NOT tried with Rasbora - the page says so; hailo-ollama
  has Ollama's API, not confirmed as OpenAI-compatible.
- `/protocols/` - its practical part: `i18n/protocols/hub-extra.ts` (one value in four protocols, the comparison, what to choose,
  the protection) and `data/protocol-example.ts` (the bytes - real: the CRC, the SDO frame and the Double are computed).
- **Home's links** (2026-12-29, the user; by the site's map and Umami's counts): every block leads to a page with much to read
  and where to go on from, none straight into the docs. Words of the revised blocks - `i18n/home-blocks.ts` (the three cards,
  the layers in a line each, the metal shop, the calculators), the rest - `ui.ts` home. The picture `home/layers.webp` has six
  steps in six equal columns - the texts stand under them. The savings' figure (42 649 -> 20 771) is September of the PUBLIC demo:
  `PROOF_MONTH`, `ui.ts` home.energy, `i18n/why` and the screen `energy-ledger-month` go together (the screen: `CAPTURE_DEMO_URL` =
  the public demo, a guest's frame - no account).
- `/your-equipment/` was reworked on 2027-01-01 (`views/Equipment.astro`, `i18n/equipment/`): a picture by every section (renders `eqp-*`,
  PICTURES.md; `assets/pictures/equipment/`), the three estimates under one `#example` - a part's number in the table is its number on the
  picture, so the rows' order and the render change together; the pictures' order is the texts' order (`KINDS`, `EXAMPLES`, `MACHINES`, `PROOF`).
  Anchors linked from elsewhere: `#example`, `#choice`, `#how`.
- `/your-equipment/` itself is the first card of that group and the first of its footer links ("Equipment owners", 2026-12-29); the
  Platform's step "Field" leads to that page's own block `#devices` (`i18n/platform` `devices`, pictures `dev-*.webp`).
  A chip under a node's or a device's part is a word or a link (`PfChip`).
- `/solutions/aquarium/light-dose/` goes on after the article: how the software and the light node do it, where to
  start (`LightDoseWays.astro`, `i18n/aquarium/dose.ts`).

## The Factory pages and the demo's metal shop (2026-11-18 - 11-20)

**The site:** `/solutions/factory/` (`views/Factory.astro` - the shop's seven zones and a part's route, live in
the demo - said to be a simulation; since 2026-12-29 the article on people, the system and the AI - five principles,
`components/FactoryWork.astro`, texts `src/i18n/factory/work-<lang>.ts`, pictures PICTURES.md section 22; the plan at work with
the zones' numbers - `PINS` - and the demo's steps by those numbers - `walk`), `/solutions/factory/automation/` (`views/FactoryAutomation.astro` - zone by zone: by hand /
with Rasbora / with what / stays with people, each zone's picture), `/solutions/factory/economics/`
(`views/FactoryEconomics.astro` - the method, the demo shop's month, the investment, the payback, three shops,
`components/FactoryCalculator.astro`; since 2027-01-01 the four main figures under the title, a picture by every section - renders
`eco-*`, PICTURES.md section 22 -, the payback drawn by `components/FactoryPayback.astro`, a bar in the tables' main column, which
stands second so a phone shows it; anchors `#result`, `#payback`, `#bottleneck`, `#calculator`). Texts `src/i18n/factory/pages-{en,uk,de,es}.ts` (uk / de written as
originals), the calculator's labels `{en,uk,de,es}.ts`, the Sources `sources.ts` (`components/FactorySources.astro`).
Every figure - `src/data/factory-economics.ts` (operations with their minutes by hand and left, `perMonth`;
investment items `CAPEX` per bath / line / machine / site; `compute` - freed hours, their money, the useful share
`usefulSharePct` (default 80 %), the payback; three `PRESETS`) - the pages' tables and texts (`{name}` filled) and
the calculator count with the same. Pictures `src/assets/pictures/factory/` (published to the iot library
`ne-development/images/current/site/solutions/factory/`). `/solutions/` itself (rebuilt 2026-12-31, `src/i18n/solutions/`): five solutions, one block each, the calculators, the industries without a block of their own (`src/i18n/industries/`), what it stands on. The factory's block on `/solutions/`; the demo link
`lib/demo.ts` `factory` (Factory/Metal shop, the visitor).

**The demo's seed:** `demo/scripts/gen-factory.py` generates migrations 062-067, 070 and 073 (the line, the oven, QC,
the utilities, the machining, the summary, the chemistry and wastewater) and `extra-res/devices/factory-devices.yaml`;
an applied migration is never edited - the generator keeps 065's old pH resource name ("Ph", renamed by 069) and
066 to its own nodes (`MACH_NODES`). Hand-written: 061 (the Factory folder and card), 068 / 071 (the guests see
the shop's processes), 069 (the pH resource `PH`), 072 (the dosing seen often - narrow bands, slow pumps).
073 (generated) - the shop's energy: its meter `pm-metal-shop` (a sub-meter of the site's Energy Field with the
metal-shop process as its load, `loadProcessIds`), the Energy Ledger's account "Metal shop" and its peak limit
170 -> 280 kW, the line's baths by the price (`price.energyProcessId`).
Hand-written later: 075-077 (the CNC tray, the line's crew, the packer - the processes' links), 078 (2026-11-29:
the shop round the clock - three shifts, seven days: the machining's, the utilities' and the chemistry's `shift`
0-24 every day, the bar stock every `deliveryEveryMin` 120; visitors never find the shop standing), 079
(2026-11-30: the showcase's pace - CNC cycles 15-40 s, setups 30 s, baths 5 s with `coatingScale` 540, drying
20 s, QC 30 s, bars of 5 parts, the stock every 10 min, the chemicals 10 min after their order, the processes
stepping every 1-2 s), 080 (the baths by their kind: chemical 10 s, rinses 3 s, `coatingScale` 270), 081 (the
oven's fault after 1 min off its band - `recoverMin`), 082 (2026-12-01: two bars in the line at once - chemical 35 s,
rinses 15 s, `coatingScale` 77; the single hoist needs ~29.4 s to serve the other bar, the model admits the second
from 28 / 11 s, 20 % spared). Local tests:
`demo/factory-fast.sh on|off|status` - every factory process with short times (its configs saved and written back).

## The site search (2026-11-09)

- One box in the header for the whole site, the docs included (`components/SiteSearch.astro`; Starlight's
  Pagefind off - `pagefind: false`): a wide screen (1200 px+) - the field left of the language, Ctrl+K /
  Cmd+K to it; narrower - a magnifier opening the field over the header's row (the docs' menu button hidden
  meanwhile). Results under it, grouped by the header's sections, a snippet each with the found words
  marked, at most 12 and 2 sections of one page; the arrows, Enter, Esc.
- The index: MiniSearch, built after every `astro build` by the integration `scripts/search-index.mjs` -
  each language's pages cut into sections (a heading and its text; the text before the h1, menus and the
  docs' section-pages list left out) into `dist/search/<lang>.json` (~200 KB gzipped), loaded on the box's
  first use. A section's link - its heading's id, else a text fragment (`#:~:text=`). Options in one place
  for both sides (`lib/searchOptions.ts`): title x3, heading x2, a word's start, a typo forgiven in words of
  4+ letters, every word required.

## The texts check (2026-11-09)

`npm run check:lang [-- uk|de] [<part> ...]` (`scripts/check-lang.mjs`; with parts - only those, to the console) - every Ukrainian and German string of the site
(src/i18n, the English fallbacks skipped) and of the guide (docs/guide/<lang>/) sent to a local LanguageTool
(docker `erikvl87/languagetool`, `127.0.0.1:LANGUAGETOOL_PORT`, never an outside service) in batches (~30 s);
a report only, rule by rule, into `ne-development/content-notices/languagetool-report.md`. The site's own style
(a plain hyphen as the dash, straight quotes) and its terms are not reported. Start the container once:
`docker run -d --name ne-languagetool --restart unless-stopped -p 127.0.0.1:8095:8010 erikvl87/languagetool`.


## The grid meter on the Modbus bus (2026-12-17)

The demo's first device on a real bus protocol (iot AGENTS_TO_DO 2026-12-17, the Modbus plan's stage 1c): the
grid meter's seven devices (`extra-res/devices/grid-meter-devices.yaml`, migration 086) are physical devices of
Rasbora's Modbus transport, reading the device emulator's `grid-meter` line (since 2026-12-21 - modbus-sim is
gone; see "The device emulator" below; unit id 1, Janitza's 19000 float block - Rasbora
`devices/nodes/grid-meter/node.yaml`). The node stays simulated: its world is - energy-grid writes the voltages,
the frequency and the registers, the Energy Field the site's balance - and the values reach the meter over the
emulator's field side; Rasbora only reads it over Modbus. No simulated twin. Env: `MODBUS_TIMEOUT_MS`,
`MODBUS_RETRIES`.

## The demo as a Modbus device (2026-12-18)

- The `interface-service` container (the core's apps/interface-service, demo/docker-compose.yml) serves migration
  087's `SCADA (Modbus TCP)` process (System group, kind modbus-server, acts as m.klein): unit id 1, float32 big
  word order in holding registers - the grid meter (0 power kW, 2 / 4 / 6 voltages, 8 frequency, 10 / 12 import /
  export kWh), the drying oven (20 temperature, 22 power), the air compressor (30 pressure, 32 power); discrete
  input 0 - the oven's heater; coil 0 - the compressor's relay (writable tag, writes off).
- Published on `MODBUS_SERVER_BIND` (127.0.0.1) : `MODBUS_SERVER_HOST_PORT` (5020) - the server's own machine only;
  never on the public address of the prod VPS.
- Sparkplug B (migration 088): the `Unified Namespace (Sparkplug B)` process (System, kind sparkplug-b, acts as
  m.klein) - edge node `spBv1.0/RasboraDemo/*/MetalShop` on the demo's device broker (compose default
  `SPARKPLUG_BROKER_URL=tcp://device-mqtt-broker:1883`, client id `rasbora-demo-<process id>`): devices
  GridMeter (Power, Voltage/L1-L3, Frequency, Energy/Import, Energy/Export), DryingOven (Temperature, Power,
  Heater), AirCompressor (Pressure, Power, Relay - writable, commands off). The broker's host port
  (DEVICE_MQTT_HOST_PORT) is published on the host - on prod keep it closed to the outside (as now).
- OPC UA (migration 089): the `SCADA (OPC UA)` process (System, kind opcua-server, acts as m.klein) - the folder
  Objects / Rasbora / MetalShop of `opc.tcp://localhost:4840` (OPCUA_SERVER_BIND 127.0.0.1, security None):
  GridMeter (Power kW, Voltage/L1-L3, Frequency, Energy/Import, Energy/Export), DryingOven (Temperature, Power,
  Heater), AirCompressor (Pressure, Power, Relay - writable, writes off).

## The oven's PLC (2026-12-18, the Modbus plan's stage 4)

- Service `oven-plc` (demo/docker-compose.edgex.yml, `demo/openplc/`): OpenPLC Runtime v3 built from its official
  sources at a pinned commit (`OPENPLC_COMMIT`, the upstream Dockerfile's steps on debian:trixie-20251020 - the
  first build ~10 min, a ~1 GB image) with `oven_control.st` compiled in (`setup.py` - the program active, RUN on
  start, Modbus 502, DNP3 / EtherNet-IP / S7 off; `start.sh` - the image's program and settings forced over a kept
  anonymous volume). Not published: Modbus inside the network only, the web editor (8080, the upstream default
  login) unreachable from outside.
- **The probe's address** is resolved once, as the runtime starts; `start.sh` checks it every `PROBE_IO_CHECK_S` (15) and ends the container
  when it moved (Docker starts it again with the new one). Before 2027-01-02 an emulator made anew by a deploy left the PLC
  polling the old address for ever - the heater stuck, the chamber at 170 C.
- The program (100 ms task): `%IW100` the chamber's probe (since 2026-12-21 - its remote analog input module, the
  emulator's `oven-io` line, polled as OpenPLC's slave device - `setup.py` writes `Slave_dev` and the runtime's
  `mbconfig.cfg`, `start.sh` resolves `PROBE_IO_HOST`: libmodbus takes addresses only), `%MW0` temperature (the
  probe's reading kept for Rasbora), `%MW1` set point (Rasbora
  ), `%MW2` band (0 - 40), `%MW3` trip (0 - 1000 = 100 C) - all 0.1 C; `%QX0.0` heater, `%QX0.1` trip (latched
  at the trip, released a band below), `%QW0` the scans' counter.
- Migration 090 + extra-res `oven-plc-devices.yaml`: the oven's temperature / heater physical at `oven-plc` (EdgeX
  names `-plc`; the heater read-only), new `Drying oven set point` (setpoint) and `Drying oven PLC trip` (switch);
  the drying-oven process `oven.control: "plc"`. Checked: the set point written (820), the heater switched by the
  PLC, the temperature over the bus each step; the program checked alone (band, hold, trip, release).

## Buses and protocols (/protocols/, 2026-12-17 - 12-18)

- The hub `src/views/Protocols.astro` and one view for every protocol's page `src/views/ProtocolPage.astro` (prop
  `page`: modbus, mqtt, opcua; pages `src/pages/[lang]/protocols/<page>.astro`): hero, sections (paragraphs,
  points, an optional figure), "In Rasbora" (claims live / possible / planned - the statuses' list is one grid:
  the badge column as wide as its widest badge), the Sources block. Texts `src/i18n/protocols/<lang>.ts` (types
  `ProtocolPage`, `ModbusPage`), the links `sources.ts`.
- The pages' texts and pictures, 2027-01-02: short sentences for a newcomer, a 3D picture beside the title and beside a section's
  text (`i18n/protocols/pictures.ts` - the key is the section's id, the alts in four languages; a picture for a missing section stops
  the build; CAN's "rasbora" is the wide one of its "In Rasbora"). A section's `cards` - facts (four stand two by two), `faults` -
  "what you see -> the cause". Anchors linked from elsewhere, keep the ids: modbus `frames`, `rs485`, `equipment`; mqtt `sparkplug`;
  opcua `plc`; can `canopen`, `equipment`.
- Figures (inline SVG, their words by locale, min-width 680px - a phone scrolls them): `ModbusFrames`, `Rs485Bus`,
  `SparkplugFlow` (node / broker / host lifelines - CONNECT with the Will, births, data, a command, the lost
  connection and the broker's NDEATH), `OpcuaTree` (the address space and a client's services). A page's 3D picture
  - `pictures` in the view (modbus: `src/assets/pictures/protocols/proto-modbus.webp`).
- Typical equipment (2026-12-26; all four pages): the block `equipment` of a page, `components/protocols/Equipment.astro`
  - cards by model (`src/data/protocol-equipment.ts`: maker, links, photo; the words by locale) and a guide screenshot
  under them. A photo (`src/assets/equipment/`, 960 x 720 on one grey) carries the maker's credit; where the maker's
  terms forbid it (Moxa, terms of use 2025-07-28; PEAK, its imprint; Siemens, its terms) - a figure of our own. "In the demo" - the model behind a demo device;
  `own` - our own hardware (its badge, a link to its page). `shot.image` - Ignition 8.3's OPC Quick Client with the
  demo's values (iot `study/ignition`; `SHOTS`): the Sparkplug tags - "Expose Tag Providers" on for the shot, the OPC UA
  tree - a read-only connection to `localhost:4840` through a port forward beside the gateway (the server answers only
  under `OPCUA_ADVERTISE_HOSTS`).
- The facts were checked against the specifications (the Sources): Modbus (modbus.org, TI SLLA272), MQTT 5.0 / 3.1.1
  (OASIS), IANA ports, Sparkplug (eclipse-sparkplug spec, Tahu proto), OPC UA Parts 1 / 3 / 4 / 6 (OPC Foundation
  reference), OpenPLC. Not stated (not found in the sources read): IEC 62541, OPC UA security policy names,
  companion specifications; for CAN - the error-counter thresholds and a length / bit-rate table (iot AGENTS_TO_DO
  2026-12-18 keeps the checked CAN facts for its page).

## CANopen in the demo (2026-12-18)

- Services `can-hub` (the software CAN bus, `tcp://can-hub:7000`; published on `CAN_HUB_BIND`:`CAN_HUB_HOST_PORT` -
  127.0.0.1:7000, this machine only - for a bus tool on the host, iot `study/can_hub_bridge.py`); the compressor's
  controller (node 5) - the device emulator's `shop-can` line since 2026-12-21 (canopen-sim is gone; Rasbora is
  the bus's NMT master).
- Migration 091 + extra-res `compressor-canopen-devices.yaml`: the compressor's pressure (0x2001, INTEGER16 x 0.01
  bar), power (0x2002, INTEGER16 x 0.01 kW) and relay (0x2003, BOOLEAN) - physical CANopen devices at node 5 (EdgeX
  names `-canopen`); the `PLC link (CANopen)` process (canopen-device, node 32): the grid meter, the oven, the
  compressor as manufacturer objects, TPDO1 = the grid power (REAL32) + the oven's temperature (INTEGER16 x 0.1),
  writes off, acting as m.klein; its EDS on Communication -> Interfaces.

## The demo's buses named (2026-12-18)

- Migration 092: bus records (the core's table `buses`) for the demo's links - "Grid meter line"
  (`tcp://modbus-sim:502` - `tcp://device-emulator:502` since migration 103) and "Oven PLC" (`tcp://oven-plc:502`) with a 500 ms timeout and one retry, "Shop CAN
  bus" (`tcp://can-hub:7000`), "Device broker" (`tcp://device-mqtt-broker:1883`) - names and descriptions on
  Communication -> Buses; no device changed (a record is named by its link).
- demo/docker-compose.edgex.yml: the device-service's `BUS_SETTINGS_URL` / `BUS_SETTINGS_REFRESH_MS`.

## Architectures (/architectures/, 2026-12-19)

- Where Rasbora stands in a system. The hub `src/views/Architectures.astro`: hero, the 3D picture, the roles as wide
  rows with a small scheme each (`components/architectures/RoleGlyph.astro`; a row with a page is a link as a whole,
  `roles.soon` - "Page in preparation" for a row without `to`; since stage 2 every role has its page), four sizes of a system (cards to the pages / anchors), the
  Network and security block-link, Sources. One view for the pages `src/views/ArchitecturePage.astro` (prop `page`:
  standalone, controller, supervised, gateway, multisite, reliability, network-security; `src/pages/[lang]/architectures/<page>.astro`): hero with the
  page's contents (its sections' anchors as chips), the 3D picture, sections (paragraphs, points, an optional figure,
  `see` - cross-links to the other pages' anchors), "In Rasbora" claims, Sources.
- The anchors are a contract: network-security `#zones #ports #rights #outside-writes #remote #encryption #backups`,
  standalone `#inside #internet #failure #backups`, controller `#star #levels #command #scale`, supervised
  `#interfaces #writes #gone #also`, gateway `#bridge #uns #maps #timing`, multisite `#each #broker #scada #agent
  #limits` - the other pages and the hub link to them; renaming one means fixing its links.
- `/architectures/reliability/` (2027-01-02, the user): the weak spot of one centre - the layers, the centre stopped (the watchdog), a site
  cut into segments (`SegmentsScheme.astro`), the link gone, what joins them, the second centre. Anchors `#layers #stopped
  #segments #offline #checked #links #double #hardware`. Its texts with the hub's block - `i18n/architectures/reliability.ts` (four languages in
  one file). Honest and to be kept so: **duplication is planned, not there**; a Rasbora as a segment under
  a central one IS checked (2027-01-02, laptop + Raspberry Pi 4, core process `central-wish`; the section `#checked` with its table -
  `ArchSection.table`); the link's reports so far come only from aquariums; Rasbora is an OPC UA server, not a client. When one of these changes - this page, the hub's `failures.limits`, multisite `#limits`. Linked from the hub (`#reliability`,
  the "computer stopped" row), the sections failure / scale / gone / each, `LinkBlocks` `reliability`.
- Texts `src/i18n/architectures/<lang>.ts` (stage 2's gateway and multisite in `more-<lang>.ts`, spread in; types `ArchHub`, `ArchPage`; English the source, uk / de / es written as
  originals), the links `sources.ts` (ISA-95, IEC 62443, NIST SP 800-82r3, OPC UA Part 2, Mosquitto, Docker's firewall
  note, WireGuard, Ollama + the protocols' ones). The hub's `home` - the home page's block-link (Home.astro, after the
  platform's threads). The footer and llms.txt link the hub; the header's nav does not (six items already).
- Figures (inline SVG, one look - `components/architectures/fig.css`, min-width 680px, a phone scrolls them; their
  words in the page's `figures`): `StandaloneSite` (site), `ControllerStar` (star), `CommandPath` (command - the
  controller's and the supervised page's words differ), `SupervisedStack` (stack), `NetworkZones` (zones),
  `GatewayBridge` (bridge), `SitesNetwork` (sites).
- Honest limits stated on the pages (check before changing them): OPC UA server - security None, anonymous; the
  device broker - anonymous, no TLS, LAN only; Modbus TCP - no security; interfaces' ports on 127.0.0.1 by default
  (Docker publishes around the host firewall); several sites - aquariums only on one Dashboard (the link between
  systems, `rasbora/docs/LINK.md`), the rest via a shared broker / SCADA / an AI agent; no shared users or configuration; the Sparkplug client configures no TLS (sites over
  the internet - via a VPN); interfaces refresh exported values once a second (`INTERFACE_VALUES_REFRESH_MS`) - a
  gateway for supervision, not for interlocks; a host value with a fallback - not a map setting; offline updates -
  planned.
- Pictures `src/assets/pictures/architectures/arch-*.webp` (iot images/dashboard PICTURES.md section 18).

## The device emulator (2026-12-21, iot PLAN_SIMULATION.md)

- Service `device-emulator` (demo/docker-compose.edgex.yml; the core's device-service image, target
  `device-emulator` - Rasbora AGENTS.md "Device emulator"): the lines in `config/device-emulator/lines.yaml` -
  `grid-meter` (Modbus TCP 502, unit 1, the Library's grid-meter), `premises-meters` (RS-485 - RTU over TCP 5021,
  the twelve rooms' Janitza UMG 96-PA, unit ids 1-12 - `scripts/gen-premises-rs485.py` generates
  `extra-res/devices/premises-meter-rs485-devices.yaml` and prints the units), `shop-can` (CANopen node 5 on
  can-hub, the Library's air-compressor; node 10 - the aquarium's light, its node type from the aquarium
  checkout mounted as the second library - `EMULATOR_LIBRARY`), `oven-io` (Modbus TCP 5022, the oven probe's analog
  input module), `device-broker` (MQTT - the AI camera, `${DEVICE_MQTT_TOPIC_ROOT}`).
  Field side `:8090`, values kept in volume `device-emulator-data`. The grid meter's line -
  `tcp://device-emulator:502` (migration 103 - its devices' registrations -emu; the alias modbus-sim is gone). Env: `EMULATOR_MODBUS_MAX_CLIENTS`,
  `EMULATOR_MODBUS_IDLE_SECONDS`, `EMULATOR_SAVE_SECONDS`, `EMULATOR_SILENT_HOLD_MS` (compose defaults).
- Migrations 097 (the grid meter line's `emulator`), 098 (the rooms' meters on RS-485 - their rows, bus type
  modbus-rtu, the line's record; their energy registers started from 0, as replaced meters), 099 (the shop CAN
  bus's `emulator`, the compressor's bus type canopen), 100 (the oven's probe - device `fs-oven-probe-io`, the
  process's `oven.devices.probe`, the "Oven I/O" record), 101 (the AI camera on the emulator - its twins gone, the
  broker's `emulator`; an uploaded frame takes the camera's real path), 102 (the Planted Aquascape's light as
  CANopen node 10 - `extra-res/devices/aquarium-light-canopen-devices.yaml`, the measured powers from TPDO1 / 2,
  the set points over SDO; its rows found by node and type - the aquarium's migration 051 may have renamed them).
- No simulated twin is left in the demo (Rasbora 2026-12-21 - a node is simulated through emulated lines; all
  154 nodes may be).
- Communication -> Buses: the emulated buses' addresses - a device made silent or answering an exception / an SDO
  abort from there (devices.simulate).

- **The Raspberry checks on the pages (2027-01-02):** `/processes/#tempo` has two tables - the laptop (`TEMPO`) and a Raspberry Pi 4
  (`TEMPO_PI`, `data/fast-control.ts`); `/architectures/reliability/#checked` - the two-Rasbora test; `/hardware/control-unit/` - the block
  `board.screen` with the guide's frame `resource-monitor-node` (its board is simulated in the demo). The demo's control node:
  `demo/plugins/demo-control-node/`, migration 124, `control-node-virtual-devices.yaml` - the readings come from a model of the load.
- **`/engineers/#kit`** links the guide's deeper pages (`/docs/extending/ui-components/`, `ui-panel/`, `process-code/`); details go there,
  not onto the page.
