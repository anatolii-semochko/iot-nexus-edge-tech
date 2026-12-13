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

See `AGENTS.md` for the decisions, the content model and the conventions.

## License

Proprietary - all rights reserved: the site's code, texts and pictures. The
Nexus Edge core it presents is open (Apache License 2.0).

## Author

**Anatolii Semochko** - [nexus-edge.tech/author](https://nexus-edge.tech/author/),
[anatoliy.semochko@gmail.com](mailto:anatoliy.semochko@gmail.com),
[LinkedIn](https://www.linkedin.com/in/anatolii-semochko/).
