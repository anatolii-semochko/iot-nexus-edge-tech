-- The aquariums' park (iot AGENTS_TO_DO.md 2026-12-31): six aquariums of this system in five places and two at sites with
-- their own systems, which report over the internet (the containers `remote-sites` - remote-sites/README.md):
-- - Dutch Aquascape, Malawi Cichlids, Clinic Nano - three of the aquarium project's test fleet (its migration 038, taken
--   out by 001), under the demo's names;
-- - School Biotope, Polar Station - Remote System processes; the station's satellite link comes and goes;
-- - the component "Aquarium park" under the cards of the Dashboard's Aquariums (the cards stay as they are), all eight
--   connected to it in three groups.
-- By seed_key / name, idempotent.

BEGIN;

-- 10 Dutch Aquascape: the full kit without a light: the whole base, CO2 on a liquid cylinder, water quality, dosing
INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated, heartbeat_control)
VALUES
  ('aquarium-control', 'Dutch Aquascape', 'aquarium-control-10', 'can', '{"bus": "can2"}'::jsonb, true, '{"stoppable": false, "warning": {"numberSkippedTicks": 3, "level": 1}, "error": {"numberSkippedTicks": 10, "level": 1}}'::jsonb),
  ('aquarium-co2-control', 'Dutch Aquascape CO2', 'aquarium-co2-control-10', 'can', '{"bus": "can2"}'::jsonb, true, '{"stoppable": false, "warning": {"numberSkippedTicks": 3, "level": 1}, "error": {"numberSkippedTicks": 10, "level": 1}}'::jsonb),
  ('aquarium-water-quality', 'Dutch Aquascape Water Quality', 'aquarium-water-quality-10', 'can', '{"bus": "can2"}'::jsonb, true, '{"stoppable": false, "warning": {"numberSkippedTicks": 3, "level": 1}, "error": {"numberSkippedTicks": 10, "level": 1}}'::jsonb),
  ('aquarium-nutrient-dosing', 'Dutch Aquascape Dosing', 'aquarium-nutrient-dosing-10', 'can', '{"bus": "can2"}'::jsonb, true, '{"stoppable": false, "warning": {"numberSkippedTicks": 3, "level": 1}, "error": {"numberSkippedTicks": 10, "level": 1}}'::jsonb)
ON CONFLICT (seed_key) DO NOTHING;
UPDATE nodes SET parent_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-10')
  WHERE seed_key IN ('aquarium-co2-control-10', 'aquarium-water-quality-10', 'aquarium-nutrient-dosing-10') AND parent_id IS NULL;
INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-10'), d.backend,
  replace(d.edgex_device_name, 'aquarium-control-01-', 'aquarium-control-10-'), d.capabilities
FROM devices d WHERE d.node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-01')
  AND d.capabilities->>'role' IN ('heartbeat', 'water-temperature', 'room-temperature', 'circulation-flow', 'circulation-pump', 'heater', 'aeration', 'uv', 'level-high', 'level-low', 'fresh-water-counter', 'fresh-water-pressure', 'fresh-water-valve', 'buzzer')
ON CONFLICT (edgex_device_name) DO NOTHING;
INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'aquarium-co2-control-10'), d.backend,
  replace(d.edgex_device_name, 'aquarium-co2-control-01-', 'aquarium-co2-control-10-'), d.capabilities
FROM devices d WHERE d.node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-co2-control-01')
  AND d.capabilities->>'role' IN ('heartbeat', 'ph', 'ph-temperature', 'cylinder-pressure', 'bubble-counter', 'co2-valve', 'led-ok', 'led-warning', 'led-alarm', 'buzzer')
ON CONFLICT (edgex_device_name) DO NOTHING;
INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'aquarium-water-quality-10'), d.backend,
  replace(d.edgex_device_name, 'aquarium-water-quality-01-', 'aquarium-water-quality-10-'), d.capabilities
FROM devices d WHERE d.node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-water-quality-01')
  AND d.capabilities->>'role' IN ('heartbeat', 'do-saturation', 'do-concentration', 'conductivity', 'nitrate', 'ammonium', 'led-ok', 'led-warning', 'led-alarm', 'buzzer')
ON CONFLICT (edgex_device_name) DO NOTHING;
INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'aquarium-nutrient-dosing-10'), d.backend,
  replace(d.edgex_device_name, 'aquarium-nutrient-dosing-01-', 'aquarium-nutrient-dosing-10-'), d.capabilities
FROM devices d WHERE d.node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-nutrient-dosing-01')
  AND d.capabilities->>'role' IN ('heartbeat', 'bottle-1-level', 'bottle-2-level', 'bottle-3-level', 'bottle-4-level', 'bottle-5-level', 'pump-1', 'pump-2', 'pump-3', 'pump-4', 'pump-5', 'pump-1-current', 'pump-2-current', 'pump-3-current', 'pump-4-current', 'pump-5-current', 'led-ok', 'led-warning', 'led-alarm', 'buzzer')
ON CONFLICT (edgex_device_name) DO NOTHING;
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Dutch Aquascape Control', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'aquarium-control', ARRAY[]::text[], n.id,
  '{"equipment": {"volumeL": 180, "surfaceLengthCm": 90, "surfaceWidthCm": 50, "waterDepthCm": 45, "pumpMaxLph": 1500, "pumpWatts": 30, "heaterWatts": 200, "co2StorageType": "liquid", "co2StorageL": 3.4, "co2FillKg": 2, "co2BubbleMg": 2, "co2FullBar": 80, "co2MinBar": 10}, "filters": [{"type": "external", "name": "Canister", "volumeL": 5, "efficiency": "high", "optional": false}], "optionalFilter": {"present": true, "inLine": false}, "pump": {"targetFlowLph": 1100, "calibrationMinutes": 3, "calibrationLagSeconds": 4}}'::jsonb
FROM nodes n WHERE n.seed_key = 'aquarium-control-10'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-control' AND p.node_id = n.id);
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Dutch Aquascape Simulation', (SELECT id FROM process_groups WHERE name = 'System'), 'simulation', 'aquarium-simulation', ARRAY['ON', 'OFF'], n.id,
  '{"params": {}, "faults": {}, "publishIntervalSeconds": 5}'::jsonb
FROM nodes n WHERE n.seed_key = 'aquarium-control-10'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-simulation' AND p.node_id = n.id);
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Dutch Aquascape CO2', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'aquarium-co2-control', ARRAY[]::text[], n.id,
  '{}'::jsonb
FROM nodes n WHERE n.seed_key = 'aquarium-co2-control-10'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-co2-control' AND p.node_id = n.id);
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Dutch Aquascape Water Quality', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'aquarium-water-quality', ARRAY[]::text[], n.id,
  '{}'::jsonb
FROM nodes n WHERE n.seed_key = 'aquarium-water-quality-10'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-water-quality' AND p.node_id = n.id);
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Dutch Aquascape Dosing', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'aquarium-nutrient-dosing', ARRAY[]::text[], n.id,
  COALESCE((SELECT jsonb_build_object('channels', config->'channels') FROM processes WHERE kind = 'aquarium-nutrient-dosing' AND node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-nutrient-dosing-01')), '{}'::jsonb)
FROM nodes n WHERE n.seed_key = 'aquarium-nutrient-dosing-10'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-nutrient-dosing' AND p.node_id = n.id);

-- 09 Malawi Cichlids: the whole base, a bio-filter + an optional pack of two, water quality and dosing (no CO2)
INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated, heartbeat_control)
VALUES
  ('aquarium-control', 'Malawi Cichlids', 'aquarium-control-09', 'can', '{"bus": "can2"}'::jsonb, true, '{"stoppable": false, "warning": {"numberSkippedTicks": 3, "level": 1}, "error": {"numberSkippedTicks": 10, "level": 1}}'::jsonb),
  ('aquarium-water-quality', 'Malawi Cichlids Water Quality', 'aquarium-water-quality-09', 'can', '{"bus": "can2"}'::jsonb, true, '{"stoppable": false, "warning": {"numberSkippedTicks": 3, "level": 1}, "error": {"numberSkippedTicks": 10, "level": 1}}'::jsonb),
  ('aquarium-nutrient-dosing', 'Malawi Cichlids Dosing', 'aquarium-nutrient-dosing-09', 'can', '{"bus": "can2"}'::jsonb, true, '{"stoppable": false, "warning": {"numberSkippedTicks": 3, "level": 1}, "error": {"numberSkippedTicks": 10, "level": 1}}'::jsonb)
ON CONFLICT (seed_key) DO NOTHING;
UPDATE nodes SET parent_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-09')
  WHERE seed_key IN ('aquarium-water-quality-09', 'aquarium-nutrient-dosing-09') AND parent_id IS NULL;
INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-09'), d.backend,
  replace(d.edgex_device_name, 'aquarium-control-01-', 'aquarium-control-09-'), d.capabilities
FROM devices d WHERE d.node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-01')
  AND d.capabilities->>'role' IN ('heartbeat', 'water-temperature', 'room-temperature', 'circulation-flow', 'circulation-pump', 'heater', 'aeration', 'uv', 'level-high', 'level-low', 'fresh-water-counter', 'fresh-water-pressure', 'fresh-water-valve', 'buzzer')
ON CONFLICT (edgex_device_name) DO NOTHING;
INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'aquarium-water-quality-09'), d.backend,
  replace(d.edgex_device_name, 'aquarium-water-quality-01-', 'aquarium-water-quality-09-'), d.capabilities
FROM devices d WHERE d.node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-water-quality-01')
  AND d.capabilities->>'role' IN ('heartbeat', 'do-saturation', 'do-concentration', 'conductivity', 'nitrate', 'ammonium', 'led-ok', 'led-warning', 'led-alarm', 'buzzer')
ON CONFLICT (edgex_device_name) DO NOTHING;
INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'aquarium-nutrient-dosing-09'), d.backend,
  replace(d.edgex_device_name, 'aquarium-nutrient-dosing-01-', 'aquarium-nutrient-dosing-09-'), d.capabilities
FROM devices d WHERE d.node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-nutrient-dosing-01')
  AND d.capabilities->>'role' IN ('heartbeat', 'bottle-1-level', 'bottle-2-level', 'bottle-3-level', 'bottle-4-level', 'bottle-5-level', 'pump-1', 'pump-2', 'pump-3', 'pump-4', 'pump-5', 'pump-1-current', 'pump-2-current', 'pump-3-current', 'pump-4-current', 'pump-5-current', 'led-ok', 'led-warning', 'led-alarm', 'buzzer')
ON CONFLICT (edgex_device_name) DO NOTHING;
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Malawi Cichlids Control', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'aquarium-control', ARRAY[]::text[], n.id,
  '{"equipment": {"volumeL": 350, "surfaceLengthCm": 150, "surfaceWidthCm": 55, "waterDepthCm": 50, "pumpMaxLph": 2400, "pumpWatts": 50, "heaterWatts": 300}, "filters": [{"type": "external", "name": "Canister", "volumeL": 10, "efficiency": "high", "optional": false}, {"type": "external", "name": "Sand filter", "volumeL": 4, "efficiency": "middle", "optional": true}, {"type": "external", "name": "Carbon reactor", "volumeL": 2, "efficiency": "low", "optional": true}], "optionalFilter": {"present": true, "inLine": false}, "pump": {"targetFlowLph": 1600, "calibrationMinutes": 3, "calibrationLagSeconds": 4}}'::jsonb
FROM nodes n WHERE n.seed_key = 'aquarium-control-09'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-control' AND p.node_id = n.id);
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Malawi Cichlids Simulation', (SELECT id FROM process_groups WHERE name = 'System'), 'simulation', 'aquarium-simulation', ARRAY['ON', 'OFF'], n.id,
  '{"params": {}, "faults": {}, "publishIntervalSeconds": 5}'::jsonb
FROM nodes n WHERE n.seed_key = 'aquarium-control-09'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-simulation' AND p.node_id = n.id);
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Malawi Cichlids Water Quality', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'aquarium-water-quality', ARRAY[]::text[], n.id,
  '{}'::jsonb
FROM nodes n WHERE n.seed_key = 'aquarium-water-quality-09'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-water-quality' AND p.node_id = n.id);
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Malawi Cichlids Dosing', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'aquarium-nutrient-dosing', ARRAY[]::text[], n.id,
  COALESCE((SELECT jsonb_build_object('channels', config->'channels') FROM processes WHERE kind = 'aquarium-nutrient-dosing' AND node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-nutrient-dosing-01')), '{}'::jsonb)
FROM nodes n WHERE n.seed_key = 'aquarium-nutrient-dosing-09'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-nutrient-dosing' AND p.node_id = n.id);

-- 06 Clinic Nano: several devices, no pump: heater, temperatures, level switches, an internal filter
INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated, heartbeat_control)
VALUES
  ('aquarium-control', 'Clinic Nano', 'aquarium-control-06', 'can', '{"bus": "can2"}'::jsonb, true, '{"stoppable": false, "warning": {"numberSkippedTicks": 3, "level": 1}, "error": {"numberSkippedTicks": 10, "level": 1}}'::jsonb)
ON CONFLICT (seed_key) DO NOTHING;
INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-06'), d.backend,
  replace(d.edgex_device_name, 'aquarium-control-01-', 'aquarium-control-06-'), d.capabilities
FROM devices d WHERE d.node_id = (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-01')
  AND d.capabilities->>'role' IN ('heartbeat', 'water-temperature', 'room-temperature', 'heater', 'level-high', 'level-low', 'internal-filter-1', 'buzzer')
ON CONFLICT (edgex_device_name) DO NOTHING;
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Clinic Nano Control', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'aquarium-control', ARRAY[]::text[], n.id,
  '{"equipment": {"volumeL": 45, "surfaceLengthCm": 45, "surfaceWidthCm": 30, "waterDepthCm": 30, "circulationPump": false, "heaterWatts": 50}, "filters": [{"type": "internal", "name": "Hang-on filter", "volumeL": 0.8, "efficiency": "middle", "optional": false}], "optionalFilter": {"present": true, "inLine": false}}'::jsonb
FROM nodes n WHERE n.seed_key = 'aquarium-control-06'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-control' AND p.node_id = n.id);
INSERT INTO processes (name, group_id, type, kind, actions, node_id, config)
SELECT 'Clinic Nano Simulation', (SELECT id FROM process_groups WHERE name = 'System'), 'simulation', 'aquarium-simulation', ARRAY['ON', 'OFF'], n.id,
  '{"params": {}, "faults": {}, "publishIntervalSeconds": 5}'::jsonb
FROM nodes n WHERE n.seed_key = 'aquarium-control-06'
  AND NOT EXISTS (SELECT 1 FROM processes p WHERE p.kind = 'aquarium-simulation' AND p.node_id = n.id);

-- the places - from old books, so that no real address has an aquarium it knows nothing of (the user, 2027-01-01): Verne,
-- Baum, Stevenson, Lofting, Swift
UPDATE nodes SET location = v.place FROM (VALUES
  ('aquarium-control-01', 'Nautilus, saloon'),
  ('aquarium-control-07', 'Nautilus, library'),
  ('aquarium-control-04', 'Nautilus, captain''s cabin'),
  ('aquarium-control-10', 'Emerald City, palace lobby'),
  ('aquarium-control-09', 'Tavern "Spy-glass", J. Silver'),
  ('aquarium-control-06', 'Dr Dolittle''s surgery, waiting room')) AS v(seed_key, place) WHERE nodes.seed_key = v.seed_key;

INSERT INTO processes (name, group_id, type, kind, actions, config)
SELECT v.name, (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'remote-system', ARRAY[]::text[], v.config::jsonb
FROM (VALUES
  ('School Biotope', '{"place": "Lilliput school, biology room", "offlineAfterMin": 5}'),
  ('Polar Station', '{"place": "Captain Hatteras''s station, North Pole", "offlineAfterMin": 15, "lostAfterHours": 48}')
) AS v(name, config)
WHERE NOT EXISTS (SELECT 1 FROM processes p WHERE p.name = v.name);

-- who sees the aquariums sees the new ones
UPDATE roles r SET rights = r.rights || (
  SELECT jsonb_object_agg(u.key, r.rights->('node:' || (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-01')))
  FROM (
    SELECT 'node:' || id AS key FROM nodes WHERE seed_key IN ('aquarium-control-06', 'aquarium-control-09', 'aquarium-control-10')
    UNION ALL SELECT 'process:' || id FROM processes WHERE kind = 'remote-system'
  ) u)
WHERE r.rights ? ('node:' || (SELECT id FROM nodes WHERE seed_key = 'aquarium-control-01'));

-- the component under the folder's cards
WITH folder AS (SELECT id FROM dashboard_cards WHERE title = 'Aquariums' AND type = 'folder' AND parent_id IS NULL),
connected AS (
  SELECT jsonb_agg(jsonb_build_object('ref', x.ref, 'group', x.grp) ORDER BY x.place) AS list FROM (
    SELECT p.id::text AS ref, v.grp, v.place FROM (VALUES
      ('aquarium-control-01', 'g1', 1), ('aquarium-control-07', 'g1', 2), ('aquarium-control-04', 'g1', 3),
      ('aquarium-control-10', 'g2', 4), ('aquarium-control-09', 'g2', 5), ('aquarium-control-06', 'g2', 6)) AS v(seed_key, grp, place)
    JOIN nodes n ON n.seed_key = v.seed_key JOIN processes p ON p.node_id = n.id AND p.kind = 'aquarium-control'
    UNION ALL SELECT id || '/*', 'g3', 7 + row_number() OVER (ORDER BY id) FROM processes WHERE kind = 'remote-system') x
), park AS (
  INSERT INTO dashboard_cards (parent_id, position, type, title, titles, component_key, view, params)
  SELECT folder.id, (SELECT COALESCE(max(position), 0) + 1 FROM dashboard_cards WHERE parent_id = folder.id), 'component', 'Aquarium park',
    '{"uk": "Парк акваріумів", "de": "Aquarienpark", "es": "Parque de acuarios"}'::jsonb, 'aquarium.fleet', 'fit-width',
    jsonb_build_object('groups', '[{"id": "g1", "name": "Head office"}, {"id": "g2", "name": "Clients"}, {"id": "g3", "name": "Remote sites"}]'::jsonb, 'aquariums', connected.list)
  FROM folder, connected
  WHERE NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE component_key = 'aquarium.fleet')
  RETURNING id, parent_id
)
UPDATE roles r SET dashboard = r.dashboard || to_jsonb(park.id) FROM park
WHERE jsonb_typeof(r.dashboard) = 'array' AND r.dashboard @> to_jsonb(park.parent_id);

COMMIT;
