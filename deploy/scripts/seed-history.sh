#!/usr/bin/env bash
# The demo's past on the server (iot AGENTS_TO_DO.md 2026-11-06, stage 3) - what `make seed-demo-history`
# does on a laptop: the Energy Ledger's simulated days (demo/scripts/seed-ledger-history.ts), then the
# aquariums' series and the service visits' records (demo/scripts/seed-demo-history.ts). Once: each seed
# keeps its own marker; RESEED=1 - made again. DAYS - 90 by default.
#   /opt/rasbora/rasbora-site/deploy/scripts/seed-history.sh
# No Node on the host: the generators run in a node container with the checkouts mounted read only (the
# scripts and the demo's plugin copied into its work folder, tsx and date-holidays installed there); their
# SQL goes into the stack's postgres. Run it after a deploy that brought the aquarium model's change of
# 2026-11-06 (a test of the past is not the water now) - an older model would take the seeded tests in.
set -euo pipefail
# the settings - deploy.env in the base folder, three above this script
DEPLOY_ENV=${DEPLOY_ENV:-$(cd "$(dirname "$0")/../../.." && pwd)/deploy.env}
# shellcheck disable=SC1090
. "$DEPLOY_ENV"
TECH="$BASE_DIR/rasbora-site"
POSTGRES=${POSTGRES_CONTAINER:-rasbora-demo-postgres}
WORK=$(mktemp -d)
trap 'rm -rf -- "$WORK"' EXIT

sql() { docker exec -i "$POSTGRES" sh -c "psql -U \"\$POSTGRES_USER\" -d \"\$POSTGRES_DB\" $*"; }
generate() { # script input.json -> SQL on stdout
  docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -e DAYS="${DAYS:-90}" -e RESEED="${RESEED:-}" \
    -e RASBORA_SOURCE_PATH=/rasbora -e AQUARIUM_PATH=/aquarium \
    -v "$BASE_DIR/rasbora:/rasbora:ro" -v "$BASE_DIR/rasbora-aquarium:/aquarium:ro" -v "$TECH/demo:/demo:ro" -v "$WORK:/work" \
    -w /work node:22-alpine sh -c "
      [ -d node_modules/tsx ] || { cp -r /demo/scripts /demo/plugins /work/ && echo '{\"type\": \"module\", \"private\": true}' > package.json &&
        npm i --silent --no-audit --no-fund --no-save tsx date-holidays >/dev/null; }
      npx tsx /work/scripts/$1 /work/$2"
}

echo "the Energy Ledger's past"
sql -At < "$TECH/demo/scripts/seed-ledger-history-input.sql" > "$WORK/ledger.json"
generate seed-ledger-history.ts ledger.json > "$WORK/ledger.sql"
sql -q -v ON_ERROR_STOP=1 < "$WORK/ledger.sql"

echo "the aquariums' past"
sql -At < "$TECH/demo/scripts/seed-demo-history-input.sql" > "$WORK/aquariums.json"
generate seed-demo-history.ts aquariums.json > "$WORK/aquariums.sql"
sql -q -v ON_ERROR_STOP=1 < "$WORK/aquariums.sql"
echo "done"
