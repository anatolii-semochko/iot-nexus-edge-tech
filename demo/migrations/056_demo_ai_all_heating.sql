-- The demo's AI on for every heating system (2026-11-10): the office building's, the house's and the
-- workshop's heating (added after 006) had no assistant row - off for everyone, though 055 switched the
-- others on. A row each, as the hangar's: the default connection, read, config / control on Confirm.
INSERT INTO ai_instances (instance_key, process_id, connection_id, access, logs)
SELECT 'process:' || p.id, p.id,
       (SELECT id FROM ai_connections WHERE is_default AND enabled ORDER BY id LIMIT 1),
       '{"read": true, "config": "confirm", "control": "confirm", "install": "off", "report": false}'::jsonb, true
FROM processes p
WHERE p.kind IN ('heating-control', 'heating-planner', 'energy-field', 'energy-grid', 'energy-ledger', 'weather-control', 'aquarium-control', 'aquarium-light-control')
  AND NOT EXISTS (SELECT 1 FROM ai_instances i WHERE i.instance_key = 'process:' || p.id)
  AND EXISTS (SELECT 1 FROM ai_connections WHERE is_default AND enabled);
