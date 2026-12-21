-- The grid meter's line is the device emulator's (2026-12-21, iot PLAN_SIMULATION.md stage 1): the demo's
-- modbus-sim (a register memory that took the simulation's values as a master's writes) gave way to the
-- device-emulator, which answers as the Janitza meter would (its register map from the Library, no writes to
-- the measurements, exceptions for addresses outside the map). The bus record names the emulator's line - the
-- simulation's values then go over the emulator's own channel, not over the bus. Idempotent.
BEGIN;

UPDATE buses
   SET settings = settings || '{"emulator": "http://device-emulator:8090/lines/grid-meter"}'::jsonb,
       description = 'The premises'' grid meter (Modbus TCP, emulated by the device emulator from the Library''s '
                     'grid-meter node type): power, energy, voltages, frequency.',
       updated_at = now()
 WHERE transport = 'modbus' AND link = 'tcp://modbus-sim:502';

COMMIT;
