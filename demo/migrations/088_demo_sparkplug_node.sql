-- Nexus Edge on a Unified Namespace (2026-12-18, iot AGENTS_TO_DO - the Modbus plan's stage 2, Sparkplug B): one
-- sparkplug-b process - the edge node spBv1.0/NexusEdgeDemo/<type>/MetalShop the interface-service publishes to the
-- demo's device broker. Its devices: GridMeter (power kW, the voltages, frequency, import / export kWh), DryingOven
-- (temperature, power, heater), AirCompressor (pressure, power, relay - writable, commands stay off). Acts as the
-- service technician (m.klein): a host's command, once enabled, goes as their command. Idempotent.
BEGIN;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config, acts_as_user_id)
SELECT 'Unified Namespace (Sparkplug B)', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'sparkplug-b',
  ARRAY[]::text[], NULL, NULL,
  jsonb_build_object('groupId', 'NexusEdgeDemo', 'edgeNodeId', 'MetalShop', 'commands', false, 'tags', (
    SELECT jsonb_agg(jsonb_build_object('name', t.name, 'device', t.device, 'deviceId', d.id, 'write', t.write) ORDER BY t.o)
    FROM (VALUES
      (1, 'Power', 'GridMeter', 'grid-meter-power-modbus', false),
      (2, 'Voltage/L1', 'GridMeter', 'grid-meter-voltage-l1-modbus', false),
      (3, 'Voltage/L2', 'GridMeter', 'grid-meter-voltage-l2-modbus', false),
      (4, 'Voltage/L3', 'GridMeter', 'grid-meter-voltage-l3-modbus', false),
      (5, 'Frequency', 'GridMeter', 'grid-meter-frequency-modbus', false),
      (6, 'Energy/Import', 'GridMeter', 'grid-meter-import-modbus', false),
      (7, 'Energy/Export', 'GridMeter', 'grid-meter-export-modbus', false),
      (8, 'Temperature', 'DryingOven', 'fs-oven-temperature', false),
      (9, 'Power', 'DryingOven', 'fs-oven-power', false),
      (10, 'Heater', 'DryingOven', 'fs-oven-heater', false),
      (11, 'Pressure', 'AirCompressor', 'fs-compressor-pressure', false),
      (12, 'Power', 'AirCompressor', 'fs-compressor-power', false),
      (13, 'Relay', 'AirCompressor', 'fs-compressor-relay', true)
    ) AS t(o, name, device, edgex, write)
    JOIN devices d ON d.edgex_device_name = t.edgex)),
  (SELECT id FROM users WHERE username = 'm.klein')
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'sparkplug-b');

COMMIT;
