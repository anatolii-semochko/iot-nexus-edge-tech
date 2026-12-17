-- The grid meter on the real bus (2026-12-17, iot AGENTS_TO_DO - the Modbus plan's stage 1c): its seven devices
-- become physical devices of the Modbus transport reading the Modbus simulator (extra-res/devices/
-- grid-meter-devices.yaml, new EdgeX names "-modbus"). The node stays simulated - its world is simulated, the path
-- is real: the simulations' writes go out over the bus and come back over it (the API's simulate-over-the-bus).
-- No simulated twin: a twin would take the values off the bus. Idempotent.
BEGIN;

UPDATE devices
SET backend = 'physical',
  edgex_device_name = edgex_device_name || '-modbus',
  edgex_device_name_simulated = NULL
WHERE edgex_device_name IN ('grid-meter-voltage-l1', 'grid-meter-voltage-l2', 'grid-meter-voltage-l3',
  'grid-meter-frequency', 'grid-meter-power', 'grid-meter-import', 'grid-meter-export');

COMMIT;
