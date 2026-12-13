-- The demo site's connection to the public grid (iot AGENTS_TO_DO.md
-- 2026-10-19 - a small German business): the meter (nexus-edge Library node
-- type grid-meter, 7 devices - extra-res/devices/grid-meter-devices.yaml)
-- and its energy-grid process "Grid Connection". Buying - a dynamic tariff
-- (the DE-LU day-ahead price + 17.5 ct/kWh grid fees, levies and taxes; the
-- time-of-use zones label the slots and are the fallback), selling - direct
-- marketing (spot - 0.4 ct/kWh); Europe/Berlin. Limits provisional - set
-- with the Energy Field's sizes. Idempotent (seed_key, edgex_device_name,
-- NOT EXISTS).
BEGIN;

-- no heartbeat of its own (an off-the-shelf meter) - heartbeat_control stays {}
INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated)
VALUES ('grid-meter', 'Grid meter', 'grid-meter-01', 'modbus-tcp', '{}'::jsonb, true)
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'grid-meter-01'), 'virtual', d.name, d.caps::jsonb
FROM (VALUES
  ('voltage', 'grid-meter-voltage-l1', '{"edgexResource": "Voltage", "readOnly": true, "step": 0.1, "min": 0, "max": 300}'),
  ('voltage', 'grid-meter-voltage-l2', '{"edgexResource": "Voltage", "readOnly": true, "step": 0.1, "min": 0, "max": 300}'),
  ('voltage', 'grid-meter-voltage-l3', '{"edgexResource": "Voltage", "readOnly": true, "step": 0.1, "min": 0, "max": 300}'),
  ('frequency', 'grid-meter-frequency', '{"edgexResource": "Frequency", "readOnly": true, "step": 0.001, "min": 45, "max": 55}'),
  ('power', 'grid-meter-power', '{"edgexResource": "Power", "readOnly": true, "step": 0.01, "min": -500, "max": 500}'),
  ('energy', 'grid-meter-import', '{"edgexResource": "Energy", "readOnly": true, "step": 0.001, "min": 0}'),
  ('energy', 'grid-meter-export', '{"edgexResource": "Energy", "readOnly": true, "step": 0.001, "min": 0}')
) AS d (type, name, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

INSERT INTO process_groups (name) VALUES ('Energy') ON CONFLICT (name) DO NOTHING;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Grid Connection', (SELECT id FROM process_groups WHERE name = 'Energy'), 'permanent', 'energy-grid',
  ARRAY[]::text[], NULL, (SELECT id FROM nodes WHERE seed_key = 'grid-meter-01'),
  jsonb_build_object(
    'nodeId', (SELECT id FROM nodes WHERE seed_key = 'grid-meter-01'),
    'voltageL1DeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-voltage-l1'),
    'voltageL2DeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-voltage-l2'),
    'voltageL3DeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-voltage-l3'),
    'frequencyDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-frequency'),
    'powerDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-power'),
    'importEnergyDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-import'),
    'exportEnergyDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-export'),
    'timeZone', 'Europe/Berlin',
    'purchase', jsonb_build_object(
      'mode', 'market',
      'surchargeCtKwh', 17.5,
      'zones', jsonb_build_array(
        jsonb_build_object('key', 'night', 'label', 'Night', 'from', '22:00', 'to', '06:00', 'priceCtKwh', 24),
        jsonb_build_object('key', 'day', 'label', 'Day', 'from', '06:00', 'to', '17:00', 'priceCtKwh', 30),
        jsonb_build_object('key', 'peak', 'label', 'Evening peak', 'from', '17:00', 'to', '22:00', 'priceCtKwh', 36))),
    'sale', jsonb_build_object('mode', 'market', 'deductionCtKwh', 0.4),
    'market', jsonb_build_object('biddingZone', 'DE-LU', 'refreshMinutes', 60),
    'limits', jsonb_build_object('maxImportKw', 200, 'maxExportKw', 250),
    'simulation', jsonb_build_object('followNominal', true, 'intervalSeconds', 60))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'energy-grid');

COMMIT;
