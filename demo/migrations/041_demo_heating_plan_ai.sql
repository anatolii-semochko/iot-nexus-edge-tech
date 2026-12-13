-- The heating planner's AI (iot AGENTS_TO_DO.md 2026-10-29, P4; nexus-edge heating-planner): its assistant
-- (the default connection, the core's default access - Config / Control: Confirm - a proposal waits for a
-- person) and its Heating Plan from 06:30 every 2 hours - after the Ledger's Day Plan (06:00): today's
-- strategy and comfort margin checked against the notes, the forecast, the prices; its Summary on the plan's
-- page. Only where not set.
BEGIN;

INSERT INTO ai_instances (instance_key, process_id, connection_id, access)
SELECT 'process:' || p.id, p.id, (SELECT id FROM ai_connections WHERE is_default ORDER BY id LIMIT 1),
  '{"read": true, "config": "confirm", "control": "confirm", "install": "off", "report": false}'::jsonb
FROM processes p
WHERE p.kind = 'heating-planner'
ON CONFLICT (instance_key) DO NOTHING;

INSERT INTO ai_schedules (instance_key, work_type, enabled, repeat, time, every_hours)
SELECT 'process:' || p.id, 'heating-plan', true, 'hours', '06:30', 2
FROM processes p
WHERE p.kind = 'heating-planner'
  AND EXISTS (SELECT 1 FROM ai_instances i WHERE i.instance_key = 'process:' || p.id)
  AND NOT EXISTS (SELECT 1 FROM ai_schedules s WHERE s.instance_key = 'process:' || p.id AND s.work_type = 'heating-plan')
ORDER BY p.id
LIMIT 1;

COMMIT;
