-- Nexus Edge as a Modbus device (2026-12-18, iot AGENTS_TO_DO - the Modbus plan's stage 2): one modbus-server
-- process - the export map a SCADA reads over Modbus TCP from the interface-service (unit id 1; the host port
-- MODBUS_SERVER_HOST_PORT, on this machine only). Holding registers - float32, big word order: the grid meter
-- (0 power kW, 2 / 4 / 6 voltages, 8 frequency, 10 / 12 import / export kWh), the drying oven (20 temperature,
-- 22 power), the air compressor (30 pressure, 32 power); discrete input 0 - the oven's heater; coil 0 - the
-- compressor's relay, marked writable but writes stay off (monitoring - the usual first step with a SCADA).
-- Acts as the service technician (m.klein): a write, once enabled, goes as their command. Idempotent.
BEGIN;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config, acts_as_user_id)
SELECT 'SCADA (Modbus TCP)', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'modbus-server',
  ARRAY[]::text[], NULL, NULL,
  jsonb_build_object('unitId', 1, 'writes', false, 'tags', (
    SELECT jsonb_agg(t ORDER BY o) FROM (VALUES
      (1, jsonb_build_object('name', 'grid_power_kw', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-power-modbus'), 'register', 0, 'description', 'Grid power, kW: + import / - export')),
      (2, jsonb_build_object('name', 'grid_voltage_l1', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-voltage-l1-modbus'), 'register', 2)),
      (3, jsonb_build_object('name', 'grid_voltage_l2', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-voltage-l2-modbus'), 'register', 4)),
      (4, jsonb_build_object('name', 'grid_voltage_l3', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-voltage-l3-modbus'), 'register', 6)),
      (5, jsonb_build_object('name', 'grid_frequency', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-frequency-modbus'), 'register', 8)),
      (6, jsonb_build_object('name', 'grid_import_kwh', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-import-modbus'), 'register', 10)),
      (7, jsonb_build_object('name', 'grid_export_kwh', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'grid-meter-export-modbus'), 'register', 12)),
      (8, jsonb_build_object('name', 'oven_temperature', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'fs-oven-temperature'), 'register', 20)),
      (9, jsonb_build_object('name', 'oven_power_kw', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'fs-oven-power'), 'register', 22)),
      (10, jsonb_build_object('name', 'compressor_pressure', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'fs-compressor-pressure'), 'register', 30)),
      (11, jsonb_build_object('name', 'compressor_power_kw', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'fs-compressor-power'), 'register', 32)),
      (12, jsonb_build_object('name', 'oven_heater', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'fs-oven-heater'), 'table', 'discrete', 'register', 0)),
      (13, jsonb_build_object('name', 'compressor_relay', 'deviceId', (SELECT id FROM devices WHERE edgex_device_name = 'fs-compressor-relay'), 'table', 'coil', 'register', 0, 'write', true))
    ) AS v(o, t))),
  (SELECT id FROM users WHERE username = 'm.klein')
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'modbus-server');

COMMIT;
