# nexus-edge-ops - the operations MCP server

An MCP server (stdio) for operating the Nexus Edge site and demo: the demo
stack on this machine and the server behind nexus-edge.tech. It runs on
the operator's machine; the server is reached over SSH with the
operator's key (BatchMode - never a password prompt).

Typed tools only - there is no free shell. A tool either reads, or makes
one narrow operational change (marked `destructiveHint`). Changes to the
system itself - a process's config, a command, a water test, a
calibration - go through the instance's own Nexus Edge MCP server
(`<origin>/api/mcp`, nexus-edge AGENTS.md "MCP server"): audited
proposals under that instance's access levels.

## Tools

| Tool | What it does | Changes |
| --- | --- | --- |
| `ops_targets` | the configured targets and what each offers | - |
| `ops_status` | every container of the stack (state, health, restarts, started at), the host's load / memory / disk | - |
| `ops_cpu` | where the CPU goes over a few seconds: cores / model, load, user / system / iowait / **steal** / idle, the stack's containers by CPU and memory, the busiest processes | - |
| `ops_logs` | a container's log since a moment, the last lines, optionally `grep -E` | - |
| `ops_restart` | `docker restart` of named containers | yes |
| `ops_db_query` | one SELECT / WITH / EXPLAIN / SHOW / TABLE / VALUES in a READ ONLY transaction with a timeout, CSV | - |
| `ops_db_schema` | the tables with row estimates, or a table's columns and indexes | - |
| `ops_api_get` | a GET to the Nexus Edge API inside the api container as the internal service (the token never leaves the target) | - |
| `ops_edgex_keeper` | EdgeX core-keeper keys: read (decoded) or write a value | on write |
| `ops_http_check` | from this machine: status, time, redirect, TLS days left | - |
| `ops_site_crawl` | the link check: crawls a site's pages, checks links, images, styles, scripts and `#anchors`; external on request | - |
| `ops_deploy` | the server's `deploy.sh`: start (in the background, a log per run) / status (the log's tail) | yes |
| `ops_seed_history` | the demo's past on the server (`seed-history.sh` beside `deploy.sh`): the Ledger's and the aquariums' history, once (`reseed` - again); start / status like the deploy | yes |

Container names are given with or without the stack prefix (`api`,
`device-service`, `edgex-core-metadata`). Answers are cut at `maxChars`.

## Setup

```bash
cd nexus-edge-tech/tools/ops-mcp
npm install
cp targets.example.json targets.json      # then set the server's address (gitignored)
claude mcp add nexus-edge-ops --scope local -- node "$PWD/server.mjs"
```

`targets.json` (or the file `NE_OPS_TARGETS` names): `maxChars`,
`sqlTimeoutSec`, and per target - `shell` (`local` / `ssh` with `ssh`:
`user@host`), `containerPrefix`, `databases` ({name: {container, user,
database}}), `api` ({container}), `edgexKeeper` ({via - a container on the
stack's network with node, url}), `deploy` ({script, logDir}), `urls`
(for `ops_http_check`).

The SSH key: the server user `nexus` (in the docker group) with the
operator's key in `authorized_keys`. A key with a passphrase needs the
SSH agent: the server is started with the client's environment
(`SSH_AUTH_SOCK`) - Claude Code passes it; a client that starts servers
with a reduced environment needs `--env SSH_AUTH_SOCK=...`.

`NE_OPS_FAMILY_ATTEMPT_MS` (default 2500): how long Node tries one
address family before the next. Its own default (250 ms) failed the
checks of the far server when IPv6 is not routed locally.
