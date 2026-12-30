# seed-ledger-history - see below
.PHONY: rename-stack ui-dev seed-ledger-history up down up-all down-all build logs ps restart edgex-up edgex-down sh check-version check-ports

COMPOSE       := docker compose -f docker-compose.yml
COMPOSE_FULL  := docker compose -f docker-compose.yml -f docker-compose.edgex.yml

# Version check (Фаза В extension points design, Rasbora AGENTS_TO_DO.md
# 2026-07-29) - simple exact-version comparison, warns and continues
# rather than blocking. Deliberately not a semver-range compatibility
# check - premature without more than one real target project to learn
# the actual shape of a compatibility break from.
#
# Targeted grep/cut per var rather than `. ./.env` - .env is dotenv
# format (unquoted values, spaces allowed - e.g. PROJECT_NAME="Test
# House"), which is not valid POSIX shell assignment syntax when
# sourced directly (found 2026-07-31: `make up-all` hard-failed, not
# just warned, for any project with a multi-word display name).
check-version:
	@if [ -f .env ]; then \
	  RASBORA_SOURCE_PATH=$$(grep -E '^(RASBORA|NEXUS_EDGE)_SOURCE_PATH=' .env | sort -r | head -1 | cut -d= -f2-); \
	  RASBORA_VERSION=$$(grep -E '^(RASBORA|NEXUS_EDGE)_VERSION=' .env | sort -r | head -1 | cut -d= -f2-); \
	  if [ -n "$$RASBORA_SOURCE_PATH" ] && [ -f "$$RASBORA_SOURCE_PATH/package.json" ]; then \
	    CURRENT=$$(grep -m1 '"version"' "$$RASBORA_SOURCE_PATH/package.json" | sed -E 's/.*"version": *"([^"]+)".*/\1/'); \
	    if [ -n "$$CURRENT" ] && [ "$$CURRENT" != "$$RASBORA_VERSION" ]; then \
	      echo "WARNING: Rasbora at $$RASBORA_SOURCE_PATH is version $$CURRENT, this project was generated/last updated against $$RASBORA_VERSION - review Rasbora's changes before building."; \
	    fi; \
	  fi; \
	fi

# Host-port collision check (Пропозиція Е, AGENTS_TO_DO.md 2026-07-29,
# implemented 2026-07-31) - same warn-not-block pattern as check-version:
# tells you about a real problem, doesn't stop the build over it.
check-ports:
	@./scripts/check-ports.sh --check

## The UI with live reload over the running stack (scripts/ui-dev.sh) - no image rebuild per change
ui-dev:
	@./scripts/ui-dev.sh

## Platform services only (postgres, redis, rabbitmq, orchestrator, api, ui)
up: rename-stack check-version check-ports
	$(COMPOSE) up -d --build

down:
	$(COMPOSE) down

## A stack started before 2026-12-30 ran as "nexus-edge-demo": its data is moved to the new name once, before the start
rename-stack:
	@SRC=$$(grep -E '^(RASBORA|NEXUS_EDGE)_SOURCE_PATH=' .env | sort -r | head -1 | cut -d= -f2-); "$$SRC/scripts/rename-stack.sh" nexus-edge-demo rasbora-demo

## Platform + EdgeX Foundry stack
up-all: rename-stack check-version check-ports
	$(COMPOSE_FULL) up -d --build

down-all:
	$(COMPOSE_FULL) down

## EdgeX Foundry stack only
edgex-up: rename-stack
	docker compose -f docker-compose.edgex.yml up -d

edgex-down:
	docker compose -f docker-compose.edgex.yml down

build: check-version check-ports
	$(COMPOSE_FULL) build

logs:
	$(COMPOSE_FULL) logs -f

ps:
	$(COMPOSE_FULL) ps

## Usage: make sh SERVICE=orchestrator
sh:
	$(COMPOSE_FULL) exec $(SERVICE) sh

restart:
	$(COMPOSE_FULL) restart

## The Energy Ledger's simulated past (iot AGENTS_TO_DO.md 2026-10-25): DAYS (90) before the recorded ones -
## once, on a running stack (the recorded days are never touched; scripts/seed-ledger-history.ts)
seed-ledger-history:
	@SRC=$$(grep -E '^(RASBORA|NEXUS_EDGE)_SOURCE_PATH=' .env | sort -r | head -1 | cut -d= -f2-); SRC=$$(cd "$$SRC" && pwd); TMP=$$(mktemp -d); \
	$(COMPOSE) exec -T postgres sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB" -At' < scripts/seed-ledger-history-input.sql > $$TMP/input.json && \
	(cd "$$SRC/apps/api" && RASBORA_SOURCE_PATH="$$SRC" DAYS=$${DAYS:-90} RESEED=$${RESEED:-} npx tsx $(CURDIR)/scripts/seed-ledger-history.ts $$TMP/input.json) > $$TMP/seed.sql && \
	$(COMPOSE) exec -T postgres sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB" -q -v ON_ERROR_STOP=1' < $$TMP/seed.sql; \
	STATUS=$$?; rm -rf $$TMP; exit $$STATUS

## The demo's past (iot AGENTS_TO_DO.md 2026-11-06, stage 3): the Energy Ledger's (above), then the aquariums' -
## their series and the service visits' tests / calibrations, DAYS (90) before the first recorded sample; once
## (a marker), RESEED=1 - made again. On a running stack, after it has recorded a while.
seed-demo-history: seed-ledger-history
	@AQ=$$(grep -m1 '^AQUARIUM_PATH=' .env | cut -d= -f2-); AQ=$$(cd "$$AQ" && pwd); SRC=$$(grep -E '^(RASBORA|NEXUS_EDGE)_SOURCE_PATH=' .env | sort -r | head -1 | cut -d= -f2-); SRC=$$(cd "$$SRC" && pwd); TMP=$$(mktemp -d); \
	$(COMPOSE) exec -T postgres sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB" -At' < scripts/seed-demo-history-input.sql > $$TMP/input.json && \
	(cd "$$SRC/apps/api" && AQUARIUM_PATH="$$AQ" DAYS=$${DAYS:-90} RESEED=$${RESEED:-} npx tsx $(CURDIR)/scripts/seed-demo-history.ts $$TMP/input.json) > $$TMP/seed.sql && \
	$(COMPOSE) exec -T postgres sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB" -q -v ON_ERROR_STOP=1' < $$TMP/seed.sql; \
	STATUS=$$?; rm -rf $$TMP; exit $$STATUS
