-- Nexus Edge as an OPC UA server (2026-12-18, iot AGENTS_TO_DO - the Modbus plan's stage 2, OPC UA): one
-- opcua-server process - the folder Objects / NexusEdge / MetalShop of the interface-service's OPC UA server
-- (opc.tcp://localhost:4840, security None - this machine only). GridMeter (Power, Voltage/L1-L3, Frequency,
-- Energy/Import, Energy/Export), DryingOven (Temperature, Power, Heater), AirCompressor (Pressure, Power, Relay -
-- writable, writes off). Acts as the service technician (m.klein). Idempotent.
BEGIN;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config, acts_as_user_id)
SELECT 'SCADA (OPC UA)', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'opcua-server',
  ARRAY[]::text[], NULL, NULL,
  jsonb_build_object('folder', 'MetalShop', 'writes', false, 'tags', (
    SELECT jsonb_agg(jsonb_strip_nulls(jsonb_build_object('name', t.name, 'deviceId', d.id, 'unit', t.unit, 'write', t.write)) ORDER BY t.o)
    FROM (VALUES
      (1, 'GridMeter/Power', 'grid-meter-power-modbus', 'kW', false),
      (2, 'GridMeter/Voltage/L1', 'grid-meter-voltage-l1-modbus', 'V', false),
      (3, 'GridMeter/Voltage/L2', 'grid-meter-voltage-l2-modbus', 'V', false),
      (4, 'GridMeter/Voltage/L3', 'grid-meter-voltage-l3-modbus', 'V', false),
      (5, 'GridMeter/Frequency', 'grid-meter-frequency-modbus', 'Hz', false),
      (6, 'GridMeter/Energy/Import', 'grid-meter-import-modbus', 'kWh', false),
      (7, 'GridMeter/Energy/Export', 'grid-meter-export-modbus', 'kWh', false),
      (8, 'DryingOven/Temperature', 'fs-oven-temperature', '°C', false),
      (9, 'DryingOven/Power', 'fs-oven-power', 'kW', false),
      (10, 'DryingOven/Heater', 'fs-oven-heater', NULL, false),
      (11, 'AirCompressor/Pressure', 'fs-compressor-pressure', 'bar', false),
      (12, 'AirCompressor/Power', 'fs-compressor-power', 'kW', false),
      (13, 'AirCompressor/Relay', 'fs-compressor-relay', NULL, true)
    ) AS t(o, name, edgex, unit, write)
    JOIN devices d ON d.edgex_device_name = t.edgex)),
  (SELECT id FROM users WHERE username = 'm.klein')
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'opcua-server');

COMMIT;
