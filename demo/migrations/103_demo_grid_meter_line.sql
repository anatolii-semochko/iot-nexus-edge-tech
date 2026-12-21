-- The grid meter's line by its own name (2026-12-21, iot PLAN_SIMULATION.md): tcp://device-emulator:502 - the
-- emulator's network alias modbus-sim is gone. EdgeX keeps a device's protocols from its first registration, so
-- the meter's seven devices get new registrations at the emulator's host (extra-res/devices/grid-meter-devices.yaml,
-- -emu) and the rows move to them; the bus record follows its link. Idempotent.
BEGIN;

UPDATE devices
   SET edgex_device_name = regexp_replace(edgex_device_name, '-modbus$', '-emu')
 WHERE edgex_device_name IN ('grid-meter-voltage-l1-modbus', 'grid-meter-voltage-l2-modbus', 'grid-meter-voltage-l3-modbus',
                             'grid-meter-frequency-modbus', 'grid-meter-power-modbus', 'grid-meter-import-modbus',
                             'grid-meter-export-modbus');

UPDATE buses
   SET link = 'tcp://device-emulator:502', updated_at = now()
 WHERE transport = 'modbus' AND link = 'tcp://modbus-sim:502'
   AND NOT EXISTS (SELECT 1 FROM buses WHERE transport = 'modbus' AND link = 'tcp://device-emulator:502');

COMMIT;
