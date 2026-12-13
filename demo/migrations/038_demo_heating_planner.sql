-- The demo's heating planner (iot AGENTS_TO_DO.md 2026-10-29, P1; nexus-edge heating-planner): one
-- "Heating Planner" on the Energy Ledger's plan for every heating system; each heating follows its plan
-- (`plannerProcessId`), the Ledger takes the heating's planned electricity (`heatingPlannerProcessId`).
-- The defaults - a room 0.5 K off its setpoint at most in the dear hours, the heat pumps at 60 %.
-- Only once.
BEGIN;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Heating Planner', (SELECT id FROM process_groups WHERE name = 'Energy'), 'permanent', 'heating-planner', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object(
    'timeZone', 'Europe/Berlin',
    'ledgerProcessId', (SELECT id FROM processes WHERE kind = 'energy-ledger' ORDER BY id LIMIT 1),
    'heatingProcessIds', COALESCE((SELECT jsonb_agg(id ORDER BY id) FROM processes WHERE kind = 'heating-control'), '[]'::jsonb))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'heating-planner')
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'energy-ledger');

UPDATE processes SET config = config || jsonb_build_object('plannerProcessId', (SELECT id FROM processes WHERE kind = 'heating-planner' ORDER BY id LIMIT 1))
WHERE kind = 'heating-control' AND NOT config ? 'plannerProcessId'
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'heating-planner');

UPDATE processes SET config = config || jsonb_build_object('heatingPlannerProcessId', (SELECT id FROM processes WHERE kind = 'heating-planner' ORDER BY id LIMIT 1))
WHERE kind = 'energy-ledger' AND NOT config ? 'heatingPlannerProcessId'
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'heating-planner');

COMMIT;
