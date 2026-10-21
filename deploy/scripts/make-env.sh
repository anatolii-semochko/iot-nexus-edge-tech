#!/usr/bin/env bash
# Creates the production demo/.env from demo/.env.example (once - an existing
# .env is never overwritten): every secret generated, the production values
# set (the time zone, the nightly reset, the demo's presentation, secure
# cookies, the map tiles' contact), the paths to the checked-out
# repositories. The OpenAI key is the only thing left to add by hand.
#   deploy/scripts/make-env.sh /opt/nexus-edge/deploy.env
set -euo pipefail
DEPLOY_ENV=${1:-/opt/nexus-edge/deploy.env}
# shellcheck disable=SC1090
. "$DEPLOY_ENV"

TECH="$BASE_DIR/nexus-edge-tech"
ENV_FILE="$TECH/demo/.env"
if [ -f "$ENV_FILE" ]; then
  echo "$ENV_FILE exists - left as it is"
  exit 0
fi
cp "$TECH/demo/.env.example" "$ENV_FILE"
chmod 600 "$ENV_FILE"

secret() { openssl rand -base64 "${1:-32}" | tr -d '/+=\n' | cut -c1-"${2:-40}"; }
set_var() {
  # KEY=value replaced in place (or appended), never echoed
  if grep -q "^$1=" "$ENV_FILE"; then
    sed -i "s|^$1=.*|$1=$2|" "$ENV_FILE"
  else
    echo "$1=$2" >> "$ENV_FILE"
  fi
}

set_var NODE_ENV production
set_var TZ Europe/Berlin
set_var NEXUS_EDGE_SOURCE_PATH "$BASE_DIR/nexus-edge"
set_var AQUARIUM_PATH "$BASE_DIR/nexus-edge-aquarium"
set_var POSTGRES_PASSWORD "$(secret)"
set_var JWT_SECRET "$(secret 48 64)"
set_var SERVICE_API_TOKEN "$(secret 48 64)"
set_var AI_SECRETS_KEY "$(openssl rand -hex 32)"
set_var ADMIN_DEFAULT_PASSWORD "$(secret 24 20)"
set_var SYSTEM_DEFAULT_PASSWORD "$(secret 24 20)"
set_var SIMULATOR_DEFAULT_PASSWORD "$(secret 24 20)"
set_var DEMO_MODE true
set_var DEMO_RESET_AT 03:00
set_var DEMO_HIDE_SIMULATION true
set_var MAP_TILES_USER_AGENT "\"NexusEdge demo (https://$SITE_DOMAIN; $ACME_EMAIL)\""

echo "Created $ENV_FILE (mode 600). Left to do by hand: OPENAI_API_KEY (and OPENAI_MODEL if needed)."
echo "The admin's first password: grep ^ADMIN_DEFAULT_PASSWORD $ENV_FILE"
