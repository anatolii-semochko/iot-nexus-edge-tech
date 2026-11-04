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
`../nexus-edge`, `docs/guide/`) with its screenshots; the site's own docs
pages live in `docs-overlay/`. The screenshots are taken from a local demo
by `scripts/capture-docs-screens.mjs`. Deploying - `deploy/README.md`
(closed to search engines until `SEARCH_INDEXING=on`); operating the server and
the demo from an MCP client - `tools/ops-mcp/README.md`.

See `AGENTS.md` for the decisions, the content model and the conventions.
