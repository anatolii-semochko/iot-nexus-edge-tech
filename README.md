# nexus-edge.tech

The website of [Nexus Edge](https://nexus-edge.tech), an open, edge-first automation platform with devices on
real buses, orchestrated processes, live simulation, an AI assistant and an MCP server. This repository also
holds the public demo's stack and the operations around it: the server, the deploys and the backups.

**Live:** [nexus-edge.tech](https://nexus-edge.tech) · [demo.nexus-edge.tech](https://demo.nexus-edge.tech) ·
the platform's code: [iot-nexus-edge](https://github.com/anatolii-semochko/iot-nexus-edge)

![The home page: the hero with the live demo's screens](.github/readme/home.webp)

## At a glance

- **816 static pages** in four languages: English, Ukrainian, German and Spanish. Each language is written
  as its own text, not machine-translated.
- **Astro 7 + Starlight.** The product pages and a full user guide are one site with one header, one
  search box and one design.
- **Interactive engineering content.** The calculators and charts (a CO2 station, pipe sizing, biofilter,
  pump, factory costs) run on typed TypeScript models. The server renders them first, and the browser runs
  the same code.
- **Its own search.** A MiniSearch index per language is built after every build and covers the site and the
  docs section by section. Press Ctrl+K. Small typos are tolerated, and the index loads only on first use.
- **Generated, not copied.** The user guide comes from the core repository at build time, and its screenshots
  are taken from the live demo in light and dark themes by a script. The Library (the device / node / process
  packages) is generated from the code.
- **SEO done properly.** Static HTML, hreflang for every language, canonical URLs, a sitemap whose dates come
  from the git history, Open Graph previews, `llms.txt`, and [IndexNow](https://www.indexnow.org) pings for
  changed pages on every deploy.
- **Production operations.** A single EU server with Caddy and automatic TLS. Builds run in a container, and
  a release swaps in without a missing page. Nightly backups are rotated daily / weekly / monthly. An
  outside uptime check runs from GitHub Actions. Visit statistics come from a self-hosted
  [Umami](https://umami.is) that respects Do Not Track.
- **Operated from an AI client.** `tools/ops-mcp/` is an MCP server with typed tools for status, logs,
  read-only SQL, HTTP / TLS checks, a link crawl and deploys. It has no free shell.

## A look around

| | |
|---|---|
| ![Solutions: green energy, factory, aquariums](.github/readme/solutions.webp) | ![Architectures: one platform in five roles](.github/readme/architectures.webp) |
| **Solutions:** what runs on the platform today, with 3D renders made for the site | **Architectures:** where Nexus Edge sits in a system, every claim marked implemented / possible / planned |
| ![Five places in a system, with schemes](.github/readme/architectures-roles.webp) | ![Buses and protocols](.github/readme/protocols.webp) |
| **Roles:** each with its own page of schemes and limits | **Protocols:** Modbus, CAN / CANopen, MQTT Sparkplug B, OPC UA, explained layer by layer |
| ![The CO2 station calculator](.github/readme/co2-calculator.webp) | ![The user guide](.github/readme/docs.webp) |
| **Calculators:** live models with a scheme drawn from the result | **Docs:** the platform's user guide, synced from the core, with screenshots from the demo |

![A Ukrainian article: written as an original, not a translation](.github/readme/ukrainian.webp)

**Phones too.** The header folds into a search icon, a language picker and the demo button. Every scheme fits
the screen width, and a tap opens it full size.

![The site on a phone: home, architectures, a Ukrainian article, the docs](.github/readme/mobile.webp)

## Stack

| Area | What is used |
|---|---|
| Site | Astro 7, Starlight, TypeScript, plain CSS with design tokens, IBM Plex fonts |
| Content | i18n modules per section (`src/i18n`), Markdown guide synced from the core, `docs-overlay/` |
| Interactivity | Astro islands without a framework: calculators, charts, the search box |
| Images | Astro's image pipeline (responsive WebP), Blender renders, schemes drawn by the author |
| Quality | `astro check`, a local LanguageTool check of the Ukrainian and German texts, a checker of every link into the demo |
| Hosting | Docker, Caddy, a nightly backup with rotation, GitHub Actions for the uptime check |
| Operations | An MCP server (Node.js, stdio) for the site and the demo |

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview
```

The docs (`/docs`) are the Nexus Edge user guide. Before `npm run dev` / `build`, the scripts copy it from the
Nexus Edge repository (`NEXUS_EDGE_PATH`, default `../nexus-edge`, `docs/guide/`) together with its
screenshots, and then add the projects' own guide parts (`GUIDE_PARTS`, the aquarium package's pages). The
site's own docs pages, the demo's roles and the system examples, live in `docs-overlay/`. The screenshots are
taken from a local demo by `scripts/capture-docs-screens.mjs`.

Other checks:

```sh
npm run check              # astro check
npm run check:lang         # uk / de texts against a local LanguageTool
npm run presentations      # the audience pages' PDFs from the running dev server
npm run check:demo-links   # every link into the demo opens what it promises
```

Deploying is described in `deploy/README.md`: the site stays closed to search engines until
`SEARCH_INDEXING=on`. Running the server and the demo from an MCP client is described in
`tools/ops-mcp/README.md`.

## The demo

`demo/` is the public demo's stack ([demo.nexus-edge.tech](https://demo.nexus-edge.tech)). It contains:

- the Nexus Edge core and the aquarium package, built from their repositories;
- the demo's own packages (`demo/plugins`: the navigator, the service visits);
- its migrations: the site, the roles, the guests and a simulated factory;
- the EdgeX device lists.

Building it needs the aquarium package's repository beside this one (`AQUARIUM_PATH`):
[iot-nexus-edge-aquarium](https://github.com/anatolii-semochko/iot-nexus-edge-aquarium). Details are in `demo/README.md`.

## Repository map

```
src/            the site: pages, components, i18n texts, models (src/lib), pictures
docs-overlay/   the site's own docs pages
scripts/        docs sync, search index, screenshot capture, text and link checks
demo/           the public demo's stack
deploy/         server setup, deploy, backups, Caddy, IndexNow
tools/ops-mcp/  the operations MCP server
```

`AGENTS.md` records the decisions, the content model and the conventions.

## License

The code is under the [Apache License 2.0](LICENSE). The content is all rights reserved: the texts, the
pictures and renders, the screenshots and media, and the Nexus Edge name and logo (see the folders in
[NOTICE](NOTICE)). The Nexus Edge core the site presents is open as well:
[iot-nexus-edge](https://github.com/anatolii-semochko/iot-nexus-edge) (Apache 2.0).

## Author

Designed, written and built by **Anatolii Semochko**: the site, its texts in four languages, the pictures,
the demo and the platform behind it.
[nexus-edge.tech/author](https://nexus-edge.tech/author/) ·
[anatoliy.semochko@gmail.com](mailto:anatoliy.semochko@gmail.com) ·
[LinkedIn](https://www.linkedin.com/in/anatolii-semochko/)
