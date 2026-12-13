-- The Energy Field's small wind turbines and every unit's own yield (the user, 2026-11-10): five Braun
-- ANTARIS 3.5 kW (3.7 kW at 420 rpm, cut-in 2 / cut-out 15 m/s, a 12 m mast) by the workshop - next to
-- nothing beside the NPS 100s, but they spin livelier and the field looks alive; their own group. Every PV
-- block and turbine gets its own constant yield factor (the spot, the shading, a neighbour's wake, the
-- unit's age) - the same units no longer show the same power: the PV ones around their group's old factor
-- (1.00 / 0.98 / 0.92) by -5..+4 %, the turbines 0.88..1.04 - an md5 of the node id, fixed: re-running
-- gives the same. Devices in extra-res/devices/energy-field-small-wind-devices.yaml. Idempotent.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated, model, latitude, longitude)
SELECT 'wind-turbine', format('Small Wind %s', lpad(n::text, 2, '0')), format('ef-small-wt%s', lpad(n::text, 2, '0')),
       'modbus-tcp', '{}'::jsonb, true, 'antaris-3-5', 51.2849, 9.5318 + (n - 1) * 0.0004
FROM generate_series(1, 5) AS n
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, n.name || ' ' || d.type, n.id, 'virtual', n.seed_key || '-' || d.type, d.caps::jsonb
FROM nodes n,
  (VALUES
    ('power', '{"edgexResource": "Power", "readOnly": true, "step": 0.01}'),
    ('energy', '{"edgexResource": "Energy", "readOnly": true, "step": 0.001, "min": 0}'),
    ('rotational-speed', '{"edgexResource": "RotationalSpeed", "readOnly": true, "step": 1, "min": 0}'),
    ('relay', '{"edgexResource": "Relay", "readOnly": false}')
  ) AS d(type, caps)
WHERE n.seed_key LIKE 'ef-small-wt%'
  AND NOT EXISTS (SELECT 1 FROM devices x WHERE x.edgex_device_name = n.seed_key || '-' || d.type);

-- the group and the turbines in the field's config
UPDATE processes p
SET config = jsonb_set(p.config, '{groups}', p.config->'groups' || jsonb_build_array(jsonb_build_object('key', 'small', 'name', 'Small wind')))
WHERE p.kind = 'energy-field' AND NOT p.config->'groups' @> '[{"key": "small"}]';

UPDATE processes p
SET config = jsonb_set(p.config, '{turbines}', p.config->'turbines' || (
  SELECT jsonb_agg(jsonb_build_object('nodeId', n.id, 'name', n.name, 'group', 'small', 'model', 'ANTARIS 3.5 kW',
           'ratedKw', 3.7, 'cutInMs', 2, 'ratedMs', 11, 'cutOutMs', 15, 'ratedRpm', 420, 'hubHeightM', 12) ORDER BY n.seed_key)
  FROM nodes n WHERE n.seed_key LIKE 'ef-small-wt%'
    AND NOT p.config->'turbines' @> jsonb_build_array(jsonb_build_object('nodeId', n.id))))
WHERE p.kind = 'energy-field'
  AND EXISTS (SELECT 1 FROM nodes n WHERE n.seed_key LIKE 'ef-small-wt%'
              AND NOT p.config->'turbines' @> jsonb_build_array(jsonb_build_object('nodeId', n.id)));

-- every unit its own yield factor - a fixed pseudo-random spread by node id
UPDATE processes p
SET config = jsonb_set(p.config, '{pvBlocks}', (
  SELECT jsonb_agg(b.item || jsonb_build_object('yieldFactor',
           round((CASE b.item->>'group' WHEN 'field2' THEN 0.98 WHEN 'roof' THEN 0.92 ELSE 1.0 END
                  * (0.95 + 0.09 * ('x' || substr(md5('pv' || (b.item->>'nodeId')), 1, 4))::bit(16)::int / 65535.0))::numeric, 3)) ORDER BY b.ord)
  FROM jsonb_array_elements(p.config->'pvBlocks') WITH ORDINALITY AS b(item, ord)))
WHERE p.kind = 'energy-field';

UPDATE processes p
SET config = jsonb_set(p.config, '{turbines}', (
  SELECT jsonb_agg(t.item || jsonb_build_object('yieldFactor',
           round((0.88 + 0.16 * ('x' || substr(md5('wt' || (t.item->>'nodeId')), 1, 4))::bit(16)::int / 65535.0)::numeric, 3)) ORDER BY t.ord)
  FROM jsonb_array_elements(p.config->'turbines') WITH ORDINALITY AS t(item, ord)))
WHERE p.kind = 'energy-field';

COMMIT;
