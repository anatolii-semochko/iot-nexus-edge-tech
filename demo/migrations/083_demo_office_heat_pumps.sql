-- The office building's heat (2026-12-01, iot AGENTS_TO_DO.md - the demo watch: since 2026-11-21 its four heat
-- pumps ran flat out at 42 kW while the rooms drew as much - the buffer tanks at 3 %, the rooms 16-19 C under
-- their 21 C, the "tanks nearly empty" warning and the AI's daily report about the cold for ten days): two more
-- aroTHERM plus 12 kW in the office plant (Heat Pump 09, 10) - 72 kW for the 16 fan coils, the tanks charge
-- again. Simulated nodes with their devices, as the estate's (025). Idempotent.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated, model)
VALUES
  ('heat-pump', 'Heat Pump 09', 'ht-pump09', 'modbus-tcp', '{}'::jsonb, true, NULL),
  ('heat-pump', 'Heat Pump 10', 'ht-pump10', 'modbus-tcp', '{}'::jsonb, true, NULL)
ON CONFLICT (seed_key) DO UPDATE SET name = EXCLUDED.name, updated_at = now();

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
  ('temperature', 'Heat Pump 09 flow-temp', 'ht-pump09', 'ht-pump09-flow-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('temperature', 'Heat Pump 09 return-temp', 'ht-pump09', 'ht-pump09-return-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('temperature', 'Heat Pump 09 outdoor-temp', 'ht-pump09', 'ht-pump09-outdoor-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('flow-rate', 'Heat Pump 09 flow-rate', 'ht-pump09', 'ht-pump09-flow-rate', '{"edgexResource": "FlowRate", "readOnly": true, "step": 0.1, "min": 0}'),
  ('thermal-power', 'Heat Pump 09 heat-power', 'ht-pump09', 'ht-pump09-heat-power', '{"edgexResource": "ThermalPower", "readOnly": true, "step": 0.01}'),
  ('thermal-energy', 'Heat Pump 09 heat-energy', 'ht-pump09', 'ht-pump09-heat-energy', '{"edgexResource": "ThermalEnergy", "readOnly": true, "step": 0.001, "min": 0}'),
  ('power', 'Heat Pump 09 power', 'ht-pump09', 'ht-pump09-power', '{"edgexResource": "Power", "readOnly": true, "step": 0.001}'),
  ('energy', 'Heat Pump 09 energy', 'ht-pump09', 'ht-pump09-energy', '{"edgexResource": "Energy", "readOnly": true, "step": 0.001, "min": 0}'),
  ('rotational-speed', 'Heat Pump 09 fan-speed', 'ht-pump09', 'ht-pump09-fan-speed', '{"edgexResource": "RotationalSpeed", "readOnly": true, "step": 1, "min": 0}'),
  ('relay', 'Heat Pump 09 relay', 'ht-pump09', 'ht-pump09-relay', '{"edgexResource": "Relay", "readOnly": false}'),
  ('temperature', 'Heat Pump 10 flow-temp', 'ht-pump10', 'ht-pump10-flow-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('temperature', 'Heat Pump 10 return-temp', 'ht-pump10', 'ht-pump10-return-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('temperature', 'Heat Pump 10 outdoor-temp', 'ht-pump10', 'ht-pump10-outdoor-temp', '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'),
  ('flow-rate', 'Heat Pump 10 flow-rate', 'ht-pump10', 'ht-pump10-flow-rate', '{"edgexResource": "FlowRate", "readOnly": true, "step": 0.1, "min": 0}'),
  ('thermal-power', 'Heat Pump 10 heat-power', 'ht-pump10', 'ht-pump10-heat-power', '{"edgexResource": "ThermalPower", "readOnly": true, "step": 0.01}'),
  ('thermal-energy', 'Heat Pump 10 heat-energy', 'ht-pump10', 'ht-pump10-heat-energy', '{"edgexResource": "ThermalEnergy", "readOnly": true, "step": 0.001, "min": 0}'),
  ('power', 'Heat Pump 10 power', 'ht-pump10', 'ht-pump10-power', '{"edgexResource": "Power", "readOnly": true, "step": 0.001}'),
  ('energy', 'Heat Pump 10 energy', 'ht-pump10', 'ht-pump10-energy', '{"edgexResource": "Energy", "readOnly": true, "step": 0.001, "min": 0}'),
  ('rotational-speed', 'Heat Pump 10 fan-speed', 'ht-pump10', 'ht-pump10-fan-speed', '{"edgexResource": "RotationalSpeed", "readOnly": true, "step": 1, "min": 0}'),
  ('relay', 'Heat Pump 10 relay', 'ht-pump10', 'ht-pump10-relay', '{"edgexResource": "Relay", "readOnly": false}')
) AS d (type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO UPDATE SET name = EXCLUDED.name;

-- the office heating's pumps: the two added (only once - while it has no Heat Pump 09)
UPDATE processes
SET config = jsonb_set(config, '{heatPumps}', config->'heatPumps' || jsonb_build_array(
      jsonb_build_object('nodeId', (SELECT id FROM nodes WHERE seed_key = 'ht-pump09'), 'name', 'Heat Pump 09', 'group', 'plant', 'model', 'aroTHERM plus 12 kW', 'ratedHeatKw', 12, 'ratedCoolKw', 10, 'nominalFlowLpm', 34, 'fanRatedRpm', 650, 'devices', jsonb_build_object('flowTemp', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-flow-temp'), 'returnTemp', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-return-temp'), 'outdoorTemp', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-outdoor-temp'), 'flowRate', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-flow-rate'), 'heatPower', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-heat-power'), 'heatEnergy', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-heat-energy'), 'power', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-power'), 'energy', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-energy'), 'fanSpeed', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-fan-speed'), 'relay', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump09-relay'))),
      jsonb_build_object('nodeId', (SELECT id FROM nodes WHERE seed_key = 'ht-pump10'), 'name', 'Heat Pump 10', 'group', 'plant', 'model', 'aroTHERM plus 12 kW', 'ratedHeatKw', 12, 'ratedCoolKw', 10, 'nominalFlowLpm', 34, 'fanRatedRpm', 650, 'devices', jsonb_build_object('flowTemp', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-flow-temp'), 'returnTemp', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-return-temp'), 'outdoorTemp', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-outdoor-temp'), 'flowRate', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-flow-rate'), 'heatPower', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-heat-power'), 'heatEnergy', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-heat-energy'), 'power', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-power'), 'energy', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-energy'), 'fanSpeed', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-fan-speed'), 'relay', (SELECT id FROM devices WHERE edgex_device_name = 'ht-pump10-relay')))
    )),
  updated_at = now()
WHERE kind = 'heating-control' AND name = 'Office building heating'
  AND NOT (config->'heatPumps') @> jsonb_build_array(jsonb_build_object('name', 'Heat Pump 09'));

COMMIT;
