-- The heating systems' storage balanced (iot AGENTS_TO_DO.md 2026-10-29): a buffer tank per kW of the
-- heat pumps - 30..50 l/kW keeps their cycles long; the hangar (3 x 12 kW, 800 l - 22 l/kW) and the
-- workshop (5 x 12 kW, 1600 l - 27 l/kW) were short - one 800 l tank more each (44 and 40 l/kW); the
-- office (33 l/kW) and the house (42 l/kW) as they are. In the system's storage group, after its tanks.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated, model)
VALUES
  ('buffer-tank', 'Buffer 7', 'ht-tank07', 'modbus-tcp', '{}'::jsonb, true, NULL),
  ('buffer-tank', 'Buffer 8', 'ht-tank08', 'modbus-tcp', '{}'::jsonb, true, NULL)
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
  ('temperature', 'Buffer 7 top-temp', 'ht-tank07', 'ht-tank07-top-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('temperature', 'Buffer 7 middle-temp', 'ht-tank07', 'ht-tank07-middle-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('temperature', 'Buffer 7 bottom-temp', 'ht-tank07', 'ht-tank07-bottom-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('temperature', 'Buffer 8 top-temp', 'ht-tank08', 'ht-tank08-top-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('temperature', 'Buffer 8 middle-temp', 'ht-tank08', 'ht-tank08-middle-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('temperature', 'Buffer 8 bottom-temp', 'ht-tank08', 'ht-tank08-bottom-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}')
) AS d(type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

-- each system's tanks: the new one added (once), in the group of its first tank
UPDATE processes p SET config = jsonb_set(p.config, '{tanks}', (p.config->'tanks') || jsonb_build_array(jsonb_build_object(
    'nodeId', (SELECT id FROM nodes WHERE seed_key = x.node_key), 'name', x.name,
    'group', p.config->'tanks'->0->'group', 'model', 'allSTOR plus 800 l', 'volumeL', 800, 'tMinC', 25, 'tMaxC', 75,
    'devices', jsonb_build_object(
      'topTemp', (SELECT id FROM devices WHERE edgex_device_name = x.node_key || '-top-temp'),
      'middleTemp', (SELECT id FROM devices WHERE edgex_device_name = x.node_key || '-middle-temp'),
      'bottomTemp', (SELECT id FROM devices WHERE edgex_device_name = x.node_key || '-bottom-temp')))))
FROM (VALUES ('Hangar heating', 'ht-tank07', 'Buffer 7'), ('Workshop heating', 'ht-tank08', 'Buffer 8')) AS x(process, node_key, name)
WHERE p.kind = 'heating-control' AND p.name = x.process
  AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements(p.config->'tanks') t WHERE (t->>'nodeId')::int = (SELECT id FROM nodes WHERE seed_key = x.node_key));

COMMIT;
