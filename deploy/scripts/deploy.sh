#!/usr/bin/env bash
# Deploys (or updates) the site and the demo on the server, as the deploy
# user:  /opt/rasbora/rasbora-site/deploy/scripts/deploy.sh
# (the first time - from a fresh clone of rasbora-site). Each run: the
# three repositories to their deploy branches, demo/.env created once
# (make-env.sh), the static site built, the demo stack built and started
# with the production override (Caddy in front), unused images pruned.
# The databases and their migrations are the stack's own - nothing here
# touches the data.
set -euo pipefail
# the settings - deploy.env in the base folder, three above this script
DEPLOY_ENV=${DEPLOY_ENV:-$(cd "$(dirname "$0")/../../.." && pwd)/deploy.env}
# shellcheck disable=SC1090
# exported - the compose files read BACKUP_* (the API lists the backups, read only)
set -a
. "$DEPLOY_ENV"
set +a

# the checkouts under their names of before 2026-12-30 (nexus-edge*) - renamed once; a link with the earlier name stays
# for what still points there (cron, demo/.env)
rename_checkout() { # earlier name, name
  if [ -d "$BASE_DIR/$1/.git" ] && [ ! -L "$BASE_DIR/$1" ] && [ ! -e "$BASE_DIR/$2" ]; then
    mv "$BASE_DIR/$1" "$BASE_DIR/$2"
    ln -s "$2" "$BASE_DIR/$1"
    echo "$1 renamed to $2"
  fi
}
rename_checkout nexus-edge rasbora
rename_checkout nexus-edge-aquarium rasbora-aquarium
rename_checkout nexus-edge-tech rasbora-site
rename_checkout nexus-edge-smart-house rasbora-smart-home

sync_repo() { # url branch dir
  if [ -d "$3/.git" ]; then
    git -C "$3" fetch --prune origin
    git -C "$3" checkout -q "$2"
    git -C "$3" reset -q --hard "origin/$2"
  else
    git clone -q --branch "$2" "$1" "$3"
  fi
  echo "$(basename "$3"): $(git -C "$3" log -1 --format='%h %s')"
}
# this script is in rasbora-site: if syncing it changed the script, the rest runs as the new
# version (bash reads a running script as it goes - the old one would finish the deploy)
SELF_BEFORE=$(sha256sum "$0" | cut -d' ' -f1)
# what the stack mounts from the checkouts (the aquarium's plugins / migrations / resources, the demo's) - the
# images don't change with them, so the containers using them are restarted below when they changed
head_of() { git -C "$1" rev-parse -q --verify HEAD 2>/dev/null || echo none; }
export MOUNTED_BEFORE=${MOUNTED_BEFORE:-"$(head_of "$BASE_DIR/rasbora-aquarium") $(head_of "$BASE_DIR/rasbora-site")"}
sync_repo "$CORE_REPO" "$CORE_BRANCH" "$BASE_DIR/rasbora"
sync_repo "$AQUARIUM_REPO" "$AQUARIUM_BRANCH" "$BASE_DIR/rasbora-aquarium"
sync_repo "$TECH_REPO" "$TECH_BRANCH" "$BASE_DIR/rasbora-site"
if [ -z "${DEPLOY_REEXEC:-}" ] && [ "$(sha256sum "$0" | cut -d' ' -f1)" != "$SELF_BEFORE" ]; then
  echo "deploy.sh changed - running the new version"
  exec env DEPLOY_REEXEC=1 bash "$0" "$@"
fi

TECH="$BASE_DIR/rasbora-site"
"$TECH/deploy/scripts/make-env.sh" "$DEPLOY_ENV"
if ! grep -q '^OPENAI_API_KEY=.\+' "$TECH/demo/.env"; then
  echo "NOTE: OPENAI_API_KEY is empty in $TECH/demo/.env - the AI assistants stay off until it is set"
fi

# the site - the static Astro build (in a container: no Node on the host). Its public values (the
# author's profiles and e-mail, the core's repository) - .env.example, a server's own .env over them; the
# -e values below win over both.
# the guide pages' dates for the sitemap (each file's last commit) - here, the build container has no git
LASTMOD="$TECH/.guide-lastmod.json"
( cd "$BASE_DIR/rasbora" && git ls-files 'docs/guide/*.md' | while read -r f; do
    printf '%s\t%s\n' "$f" "$(git log -1 --format=%cI -- "$f")"
  done ) | python3 -c 'import sys, json; print(json.dumps(dict(l.rstrip("\n").split("\t", 1) for l in sys.stdin if "\t" in l)))' > "$LASTMOD" \
  || echo "NOTE: the guide dates not read - the sitemap without lastmod"
SITE_ENV=(--env-file "$TECH/.env.example")
if [ -f "$TECH/.env" ]; then SITE_ENV+=(--env-file "$TECH/.env"); fi
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp "${SITE_ENV[@]}" \
  -e SITE_URL="https://$SITE_DOMAIN" -e PUBLIC_DEMO_URL="https://$DEMO_DOMAIN/" -e RASBORA_PATH=/rasbora \
  -e GUIDE_LASTMOD_FILE=/site/.guide-lastmod.json -e GUIDE_PARTS=/aquarium/docs/guide -e PUBLIC_SEARCH_INDEXING="${SEARCH_INDEXING:-off}" \
  -e PUBLIC_UMAMI_SRC="https://${STATS_DOMAIN:-stats.$SITE_DOMAIN}/script.js" \
  -e SITE_OUT_DIR=./dist-next \
  -v "$TECH:/site" -v "$BASE_DIR/rasbora:/rasbora:ro" -v "$BASE_DIR/rasbora-aquarium:/aquarium:ro" -w /site node:22-alpine \
  sh -c "rm -rf dist-next && npm ci --no-audit --no-fund && npm run build"
# the new build into dist (Caddy serves it, a bind mount - so its contents are synced, the folder itself kept):
# the assets first, then the pages - each file replaced at once (rsync writes a temporary file and renames
# it), the old ones deleted last; a page is never missing while the site changes (2026-12-22). A failed
# build above stops the script (set -e) and the site stays as it was.
# IndexNow's key file (the engines check it to trust the submit below) - into the build, so the sync keeps it
INDEXNOW=off
if [ "${SEARCH_INDEXING:-off}" = "on" ] && [ -n "${INDEXNOW_KEY:-}" ]; then
  printf '%s' "$INDEXNOW_KEY" > "$TECH/dist-next/$INDEXNOW_KEY.txt"
  INDEXNOW=on
fi
mkdir -p "$TECH/dist"
if command -v rsync >/dev/null; then
  rsync -a --exclude='*.html' "$TECH/dist-next/" "$TECH/dist/"
  rsync -a --delete-delay "$TECH/dist-next/" "$TECH/dist/"
else
  echo "NOTE: rsync missing (deploy/scripts/server-setup.sh installs it) - the site copied over"
  cp -a "$TECH/dist-next/." "$TECH/dist/"
fi
rm -rf "$TECH/dist-next"
# the new and changed pages to the IndexNow engines (Bing, Yandex, Seznam...) - now that they are live; a
# failure never stops the deploy (the pages go again next time)
if [ "$INDEXNOW" = on ]; then
  python3 "$TECH/deploy/scripts/indexnow.py" "$TECH/dist" "$BASE_DIR/indexnow-state.json" \
    "https://$SITE_DOMAIN" "$INDEXNOW_KEY" "${INDEXNOW_ENDPOINT:-https://api.indexnow.org/indexnow}" \
    || echo "NOTE: IndexNow submit failed - the site is deployed"
fi

# the demo stack behind Caddy
cd "$TECH/demo"
# the X-Robots-Tag Caddy sends on the site and the demo (SEARCH_INDEXING)
if [ "${SEARCH_INDEXING:-off}" = "on" ]; then ROBOTS_TAG="all"; else ROBOTS_TAG="noindex, nofollow"; fi
# the visits' statistics (Umami): its address and its tracker for the demo's UI build
STATS_DOMAIN=${STATS_DOMAIN:-stats.$SITE_DOMAIN}
UMAMI_SRC="https://$STATS_DOMAIN/script.js"
# the demo's link preview (Open Graph tags in its UI build): its own address and the picture the site serves
LINK_PREVIEW_URL="https://$DEMO_DOMAIN/"
LINK_PREVIEW_IMAGE="https://$SITE_DOMAIN/og-demo.png"
export SITE_DOMAIN DEMO_DOMAIN STATS_DOMAIN ACME_EMAIL ROBOTS_TAG UMAMI_SRC LINK_PREVIEW_URL LINK_PREVIEW_IMAGE
COMPOSE=(docker compose -f docker-compose.yml -f docker-compose.edgex.yml -f ../deploy/docker-compose.prod.yml)
"${COMPOSE[@]}" build
# Services the compose files no longer have - removed by name before the stack comes up (never --remove-orphans:
# it takes the EdgeX containers of the split compose files too). modbus-sim / canopen-sim - the device emulator
# plays their devices since 2026-12-21 (iot PLAN_SIMULATION.md); a canopen-sim left running would be a second
# node 5 on the CAN bus. A name already gone is skipped.
RETIRED=(rasbora-demo-modbus-sim rasbora-demo-canopen-sim)
for c in "${RETIRED[@]}"; do
  if docker container inspect "$c" >/dev/null 2>&1; then
    echo "a retired service: $c - removed"
    docker rm -f "$c" >/dev/null
  fi
done
# the stack of before 2026-12-30 (nexus-edge-demo): its data moved to the new name, once
"$BASE_DIR/rasbora/scripts/rename-stack.sh" nexus-edge-demo rasbora-demo
"${COMPOSE[@]}" up -d
read -r AQUARIUM_BEFORE TECH_BEFORE <<<"$MOUNTED_BEFORE"
changed() { [ "$2" = none ] || ! git -C "$1" diff --quiet "$2" HEAD -- "${@:3}"; }
if changed "$BASE_DIR/rasbora-aquarium" "$AQUARIUM_BEFORE" plugins migrations extra-res ||
  changed "$TECH" "$TECH_BEFORE" demo/plugins demo/migrations demo/extra-res; then
  echo "the mounted plugins / migrations / resources changed - the api and the orchestrator restarted"
  "${COMPOSE[@]}" restart api orchestrator
fi
# the device-service reads the devices' files at its start only - new ones are registered by a restart, after the
# api applied the migrations naming them (2026-12-27)
if changed "$BASE_DIR/rasbora-aquarium" "$AQUARIUM_BEFORE" extra-res ||
  changed "$TECH" "$TECH_BEFORE" demo/extra-res; then
  echo "the devices' files changed - the device-service restarted"
  "${COMPOSE[@]}" restart device-service
fi
# the demo's remote systems read their code and the aquarium's package at their start (2027-01-01)
if changed "$BASE_DIR/rasbora-aquarium" "$AQUARIUM_BEFORE" plugins/aquarium ||
  changed "$TECH" "$TECH_BEFORE" demo/remote-sites; then
  echo "the remote systems' files changed - remote-sites restarted"
  "${COMPOSE[@]}" restart remote-sites
fi
# the Caddyfile is a mounted file - a new one (a pull replaces the file) needs Caddy recreated (2026-12-01)
if changed "$TECH" "$TECH_BEFORE" deploy/Caddyfile; then
  echo "the Caddyfile changed - Caddy recreated"
  "${COMPOSE[@]}" up -d --force-recreate --no-deps caddy
fi
docker image prune -f >/dev/null
"${COMPOSE[@]}" ps --format 'table {{.Name}}\t{{.Status}}'
echo "Deployed: https://$SITE_DOMAIN  https://$DEMO_DOMAIN"
