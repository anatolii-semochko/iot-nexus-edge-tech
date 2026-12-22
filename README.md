# nexus-edge.tech

The website of [Nexus Edge](https://nexus-edge.tech) - an open, edge-first
automation platform: devices on real buses, orchestrated processes, live
simulation, an AI assistant and an MCP server.

Built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build); static output, four languages
(English, Spanish, German, Ukrainian).

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview
```

The docs (`/docs`) are the Nexus Edge user guide: `npm run dev` / `build`
first copy it from the Nexus Edge repo (`NEXUS_EDGE_PATH`, default
`../nexus-edge`, `docs/guide/`) with its screenshots, then the projects' own
guide parts (`GUIDE_PARTS` - the aquarium package's pages); the site's own docs
pages - the demo's roles and the system examples - live in `docs-overlay/`. The screenshots are taken from a local demo
by `scripts/capture-docs-screens.mjs`. Deploying - `deploy/README.md`
(closed to search engines until `SEARCH_INDEXING=on`); operating the server and
the demo from an MCP client - `tools/ops-mcp/README.md`.

## The demo

`demo/` - the public demo's stack (demo.nexus-edge.tech): the Nexus Edge core
and the aquarium package built from their repositories, the demo's own
packages (`demo/plugins` - the navigator, the service visits), its migrations
(the site, the roles, the guests) and the EdgeX device lists; `demo/README.md`.

## What is here (for a reviewer)

- The site: Astro + Starlight, four languages, the user guide synced from the
  core, link previews, privacy-friendly statistics (Umami), the build checks
  (`scripts/check-lang.mjs`, `check-demo-links.mjs`).
- The demo (`demo/`): a target project on the Nexus Edge core - its own
  device packages, migrations (roles, guests, a simulated factory) and the
  EdgeX device lists. Building it needs the aquarium package's repository
  (`AQUARIUM_PATH`), which is private; the live result is
  [demo.nexus-edge.tech](https://demo.nexus-edge.tech).
- Operations: one server behind Caddy (`deploy/` - setup, deploy, nightly
  backups), an outside uptime check (`.github/workflows/uptime.yml`) and an MCP
  server that runs the site and the demo from an AI client (`tools/ops-mcp/`).

See `AGENTS.md` for the decisions, the content model and the conventions.

## License

The code - [Apache License 2.0](LICENSE). The content - all rights reserved:
the texts, the pictures and renders, the screenshots and media, the Nexus Edge
name and logo (the folders - [NOTICE](NOTICE)). The Nexus Edge core the site
presents is open as well:
[iot-nexus-edge](https://github.com/anatolii-semochko/iot-nexus-edge) (Apache 2.0).

## Author

**Anatolii Semochko** - [nexus-edge.tech/author](https://nexus-edge.tech/author/),
[anatoliy.semochko@gmail.com](mailto:anatoliy.semochko@gmail.com),
[LinkedIn](https://www.linkedin.com/in/anatolii-semochko/).
