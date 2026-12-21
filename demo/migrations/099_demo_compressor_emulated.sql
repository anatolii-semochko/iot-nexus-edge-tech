-- The shop's CAN bus is the device emulator's (2026-12-21, iot PLAN_SIMULATION.md stage 4): the compressor's
-- CANopen controller (node 5) - built from the Library's air-compressor objects - replaces canopen-sim, which took
-- the simulation's values as a master's SDO writes. The bus record names the emulator's line: the simulation's
-- pressure and power go over the emulator's channel, the bus carries Nexus Edge's SDO reads, the relay's write and
-- the heartbeat. The node's bus type follows its node type (canopen). Idempotent.
BEGIN;

UPDATE buses
   SET settings = settings || '{"emulator": "http://device-emulator:8090/lines/shop-can"}'::jsonb,
       description = 'The software CAN bus (can-hub): the air compressor''s CANopen controller (node 5, emulated by '
                     'the device emulator) and Nexus Edge as node 32.',
       updated_at = now()
 WHERE transport = 'can' AND link = 'tcp://can-hub:7000';

UPDATE nodes SET bus_type = 'canopen' WHERE seed_key = 'fs-compressor';

COMMIT;
