-- The demo's Energy Ledger L5 (iot AGENTS_TO_DO.md 2026-10-21): the AI
-- assistant on the energy and heating instances (the default connection,
-- the core's default access - Config / Control: Confirm), the ledger's
-- Daily Report every day at 07:00, and a story for it to find - Field 1's
-- PV 07 soiled (a simulated fault the forecast doesn't know: 78 % of what
-- it should give). Only where not set.
BEGIN;

INSERT INTO ai_instances (instance_key, process_id, connection_id, access)
SELECT 'process:' || p.id, p.id, (SELECT id FROM ai_connections WHERE is_default ORDER BY id LIMIT 1),
  '{"read": true, "config": "confirm", "control": "confirm", "install": "off", "report": false}'::jsonb
FROM processes p
WHERE p.kind IN ('weather-control', 'energy-grid', 'energy-field', 'heating-control', 'energy-ledger')
ON CONFLICT (instance_key) DO NOTHING;

INSERT INTO ai_schedules (instance_key, work_type, enabled, repeat, time)
SELECT 'process:' || p.id, 'daily-report', true, 'day', '07:00'
FROM processes p
WHERE p.kind = 'energy-ledger'
  AND NOT EXISTS (SELECT 1 FROM ai_schedules s WHERE s.instance_key = 'process:' || p.id AND s.work_type = 'daily-report')
ORDER BY p.id
LIMIT 1;

UPDATE processes
SET config = jsonb_set(config, '{simulation}', COALESCE(config->'simulation', '{}'::jsonb)
  || jsonb_build_object('pvLosses', jsonb_build_object((SELECT id FROM nodes WHERE seed_key = 'ef-field1-pv07')::text, 0.78)))
WHERE kind = 'energy-field' AND NOT COALESCE(config->'simulation', '{}'::jsonb) ? 'pvLosses'
  AND EXISTS (SELECT 1 FROM nodes WHERE seed_key = 'ef-field1-pv07');

COMMIT;
