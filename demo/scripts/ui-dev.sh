#!/bin/bash
# The demo's UI with live reload (iot AGENTS_TO_DO.md 2026-11-09): Vite's dev server over Rasbora's
# apps/ui with this stack's plugins - the aquarium's, then this project's own on top, linked into one
# folder the way apps/ui/Dockerfile copies them - and /api, /ws sent to the running stack's UI (its nginx).
# A change in apps/ui, devices/ or a plugin shows in the browser at once; no image rebuild. The stack
# itself (`make up`) must be running. The aquarium's guide part - on the Docs page too. Settings - .env: UI_DEV_PORT (the dev server, default 8092),
# UI_PORT (the stack's UI it proxies to), RASBORA_SOURCE_PATH, AQUARIUM_PATH.
set -euo pipefail
cd "$(dirname "$0")/.."

env_get() { grep -m1 "^$1=" .env | cut -d= -f2- || true; }

CORE=$(env_get RASBORA_SOURCE_PATH)
NEXUS=$(realpath "${CORE:-$(env_get NEXUS_EDGE_SOURCE_PATH)}")
AQUARIUM=$(realpath "$(env_get AQUARIUM_PATH)")
UI_PORT=$(env_get UI_PORT)
DEV_PORT=$(env_get UI_DEV_PORT)
DEV_PORT=${DEV_PORT:-8092}

if ss -ltn | awk '{print $4}' | grep -q ":${DEV_PORT}$"; then
  echo "Port ${DEV_PORT} is taken - set UI_DEV_PORT in .env" >&2
  exit 1
fi

# one folder of links: the aquarium's plugins, this project's own over them (the same name - ours)
PLUGINS=.ui-dev/plugins
rm -rf "$PLUGINS"
mkdir -p "$PLUGINS"
for dir in "$AQUARIUM"/plugins/*/ "$PWD"/plugins/*/; do
  [ -d "$dir" ] || continue
  ln -sfn "$(realpath "$dir")" "$PLUGINS/$(basename "$dir")"
done

export UI_PLUGINS_DIR="$PWD/$PLUGINS"
# the aquarium's guide pages over the core's (the Docs page, as the image copies them)
export UI_GUIDE_PART_DIR="$AQUARIUM/docs/guide"
export UI_DEV_PROXY="http://localhost:${UI_PORT}"
export UI_DEV_PORT="$DEV_PORT"
export VITE_PROJECT_NAME="$(env_get PROJECT_NAME)"
export VITE_NODE_ENV="$(env_get NODE_ENV)"
export VITE_HOME_URL="$(env_get HOME_URL)"
export VITE_HOME_LANGS="$(env_get HOME_LANGS)"

echo "The demo UI with live reload: http://localhost:${DEV_PORT}/ (the stack's API through :${UI_PORT})"
cd "$NEXUS/apps/ui"
exec ./node_modules/.bin/vite --host 127.0.0.1 --strictPort
