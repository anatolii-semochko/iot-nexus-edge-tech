-- The demo's service visits (iot AGENTS_TO_DO.md 2026-11-06, stage 2; plugins/demo-maintenance): the process
-- that does the technician's work on the simulated aquariums - Monday and Thursday from 09:00 (Europe/Berlin),
-- now and then a day late, now and then an item left to the next visit. It acts for Markus Klein (the Service
-- technician, migration 045 - nexus-edge migration 105's `acts_as_user_id`): his rights, his name on the
-- tests, the calibrations and the commands.
BEGIN;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Service visits', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'demo-maintenance', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object('timeZone', 'Europe/Berlin', 'visits', jsonb_build_object('days', jsonb_build_array('mon', 'thu'), 'at', '09:00'))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'demo-maintenance');

UPDATE processes SET acts_as_user_id = (SELECT id FROM users WHERE username = 'm.klein')
WHERE kind = 'demo-maintenance' AND acts_as_user_id IS NULL;

COMMIT;
