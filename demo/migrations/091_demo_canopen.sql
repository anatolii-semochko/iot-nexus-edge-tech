-- CANopen in the demo (2026-12-18, iot AGENTS_TO_DO - the CANopen step), both ways, on the software CAN bus
-- (can-hub):
--  - the air compressor's devices become physical devices of the CANopen transport at the simulated node 5
--    (canopen-sim; extra-res/devices/compressor-canopen-devices.yaml) - no simulated twins: the node's simulation
--    writes over the bus;
--  - Nexus Edge itself is CANopen node 32 (a canopen-device process): the grid meter, the oven, the compressor as
--    manufacturer objects, TPDO1 with the grid power and the oven's temperature, its EDS on Communication ->
--    Interfaces; writes off, acting as the service technician (m.klein).
-- Idempotent.
BEGIN;

UPDATE devices SET backend = 'physical', edgex_device_name = edgex_device_name || '-canopen', edgex_device_name_simulated = NULL
WHERE edgex_device_name IN ('fs-compressor-pressure', 'fs-compressor-power', 'fs-compressor-relay');

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config, acts_as_user_id)
SELECT 'PLC link (CANopen)', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'canopen-device',
  ARRAY[]::text[], NULL, NULL,
  jsonb_build_object('bus', 'tcp://can-hub:7000', 'nodeId', 32, 'heartbeatMs', 1000, 'writes', false,
    'tpdo', jsonb_build_object('periodMs', 1000, 'tags', jsonb_build_array('grid_power_kw', 'oven_temperature')),
    'tags', (
      SELECT jsonb_agg(jsonb_build_object('name', t.name, 'deviceId', d.id, 'index', t.idx, 'subindex', t.sub, 'dataType', t.dt, 'scale', t.scale, 'write', t.write) ORDER BY t.o)
      FROM (VALUES
        (1, 'grid_power_kw', 'grid-meter-power-modbus', '0x2000', 0, 'real32', 1, false),
        (2, 'grid_voltage_l1', 'grid-meter-voltage-l1-modbus', '0x2001', 1, 'int16', 0.1, false),
        (3, 'grid_voltage_l2', 'grid-meter-voltage-l2-modbus', '0x2001', 2, 'int16', 0.1, false),
        (4, 'grid_voltage_l3', 'grid-meter-voltage-l3-modbus', '0x2001', 3, 'int16', 0.1, false),
        (5, 'oven_temperature', 'fs-oven-temperature-plc', '0x2010', 0, 'int16', 0.1, false),
        (6, 'oven_setpoint', 'fs-oven-setpoint-plc', '0x2011', 0, 'int16', 0.1, true),
        (7, 'compressor_pressure', 'fs-compressor-pressure-canopen', '0x2020', 0, 'int16', 0.01, false),
        (8, 'compressor_relay', 'fs-compressor-relay-canopen', '0x2021', 0, 'bool', 1, true)
      ) AS t(o, name, edgex, idx, sub, dt, scale, write)
      JOIN devices d ON d.edgex_device_name = t.edgex)),
  (SELECT id FROM users WHERE username = 'm.klein')
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'canopen-device');

COMMIT;
