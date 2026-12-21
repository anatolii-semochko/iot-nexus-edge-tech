-- The drying oven's probe on remote I/O (2026-12-21, iot PLAN_SIMULATION.md stage 4): the simulation no longer
-- writes the chamber's temperature into the PLC's memory as a master would - it gives the probe its temperature
-- over the device emulator's channel (the oven-io line, an analog input module), the PLC polls the module (its
-- %IW100) and Nexus Edge reads the temperature from the PLC, as on a real oven. The probe is a device of the oven
-- (extra-res/devices/oven-io-devices.yaml), the process's `oven.devices.probe`; the module's line gets its bus record.
-- Idempotent.
BEGIN;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT 'temperature', 'Drying oven probe', (SELECT id FROM nodes WHERE seed_key = 'fs-oven'), 'physical', 'fs-oven-probe-io',
  '{"edgexResource": "Temperature", "readOnly": true, "step": 0.1}'::jsonb
ON CONFLICT (edgex_device_name) DO NOTHING;

UPDATE processes SET config = jsonb_set(config, '{oven,devices}',
  config->'oven'->'devices' || jsonb_build_object('probe', (SELECT id FROM devices WHERE edgex_device_name = 'fs-oven-probe-io')))
WHERE kind = 'drying-oven';

INSERT INTO buses (name, transport, link, description, settings) VALUES
  ('Oven I/O', 'modbus', 'tcp://device-emulator:5022',
   'The drying oven''s remote analog input module (its chamber probe), polled by the oven''s PLC; emulated by the '
   'device emulator.',
   '{"timeoutMs": 500, "retries": 1, "emulator": "http://device-emulator:8090/lines/oven-io"}')
ON CONFLICT (transport, link) DO NOTHING;

COMMIT;
