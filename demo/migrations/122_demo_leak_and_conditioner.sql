-- The leak sensors and a water conditioner (iot AGENTS_TO_DO.md 2027-01-02):
-- - Dutch Aquascape, Malawi Cichlids, Clinic Nano are made by 117, after the aquarium project's migration 054 has run -
--   on a fresh database they get their leak sensor here (the same rows);
-- - Malawi Cichlids has no plants: its fifth pump gives a water conditioner by the liters of fresh water, diluted so that
--   a dose is long enough for the pump. Once - a later choice in the UI stays.
BEGIN;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT 'level-switch', 'Leak sensor', d.node_id, d.backend, replace(d.edgex_device_name, '-level-low', '-leak'),
  '{"edgexResource": "Level", "readOnly": true, "role": "leak"}'::jsonb
FROM devices d
WHERE d.edgex_device_name ~ '^aquarium-control-[0-9]{2}-level-low$' AND d.capabilities->>'role' = 'level-low'
ON CONFLICT (edgex_device_name) DO NOTHING;

UPDATE processes p SET config = coalesce(p.config, '{}'::jsonb) || '{"channels": [
  {"name": "N", "dailyMl": 0, "enabled": false, "mode": "daily", "mlPer100L": 2},
  {"name": "P", "dailyMl": 0, "enabled": false, "mode": "daily", "mlPer100L": 2},
  {"name": "K", "dailyMl": 10, "enabled": true, "mode": "daily", "mlPer100L": 2},
  {"name": "Trace elements", "dailyMl": 3, "enabled": true, "mode": "daily", "mlPer100L": 2},
  {"name": "Conditioner 1:5", "dailyMl": 0, "enabled": true, "mode": "freshWater", "mlPer100L": 15}]}'::jsonb
FROM nodes n
WHERE n.id = p.node_id AND n.seed_key = 'aquarium-nutrient-dosing-09' AND p.kind = 'aquarium-nutrient-dosing'
  AND jsonb_typeof(p.config->'channels') IS DISTINCT FROM 'array';

COMMIT;
