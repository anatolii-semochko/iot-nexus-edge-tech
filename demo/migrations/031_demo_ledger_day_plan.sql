-- The demo's Energy Ledger stage D (iot AGENTS_TO_DO.md 2026-10-25): the AI's Day Plan for the ledger -
-- from 06:00 every 2 hours (the calendar's "every N hours"): today's strategy and reserve checked against
-- the day's notes, the similar days, the forecast; its summary shown on the Energy scene. Only where not set.
BEGIN;

INSERT INTO ai_schedules (instance_key, work_type, enabled, repeat, time, every_hours)
SELECT 'process:' || p.id, 'day-plan', true, 'hours', '06:00', 2
FROM processes p
WHERE p.kind = 'energy-ledger'
  AND EXISTS (SELECT 1 FROM ai_instances i WHERE i.instance_key = 'process:' || p.id)
  AND NOT EXISTS (SELECT 1 FROM ai_schedules s WHERE s.instance_key = 'process:' || p.id AND s.work_type = 'day-plan')
ORDER BY p.id
LIMIT 1;

COMMIT;
