-- The drying oven on its own PLC (2026-12-18, iot AGENTS_TO_DO - the Modbus plan's stage 4): the oven's
-- temperature and heater become physical devices at the OpenPLC runtime (extra-res/devices/oven-plc-devices.yaml),
-- two new ones join them - the PLC's set point (type setpoint) and its over-temperature trip (type switch) - and the
-- drying-oven process hands the control to the PLC (`oven.control: "plc"`): it writes the set point and reads the
-- heater; the PLC does the band and the interlock. The heater is read-only for Nexus Edge now - the PLC drives it.
-- No simulated twins: the node's simulation writes the temperature over the bus. Idempotent.
BEGIN;

UPDATE devices SET backend = 'physical', edgex_device_name = 'fs-oven-temperature-plc', edgex_device_name_simulated = NULL
WHERE edgex_device_name = 'fs-oven-temperature';

UPDATE devices SET backend = 'physical', edgex_device_name = 'fs-oven-heater-plc', edgex_device_name_simulated = NULL,
  capabilities = capabilities || '{"readOnly": true}'::jsonb
WHERE edgex_device_name = 'fs-oven-heater';

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = 'fs-oven'), 'physical', d.edgex, d.caps::jsonb
FROM (VALUES
  ('setpoint', 'Drying oven set point', 'fs-oven-setpoint-plc', '{"edgexResource": "Setpoint", "readOnly": false, "step": 0.1, "min": 0, "max": 95, "unit": "°C"}'),
  ('switch', 'Drying oven PLC trip', 'fs-oven-trip-plc', '{"edgexResource": "Switch", "readOnly": true}')
) AS d (type, name, edgex, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

UPDATE processes SET config = jsonb_set(jsonb_set(config, '{oven,control}', '"plc"'), '{oven,devices}',
  config->'oven'->'devices' || jsonb_build_object(
    'setpoint', (SELECT id FROM devices WHERE edgex_device_name = 'fs-oven-setpoint-plc'),
    'trip', (SELECT id FROM devices WHERE edgex_device_name = 'fs-oven-trip-plc')))
WHERE kind = 'drying-oven';

COMMIT;
