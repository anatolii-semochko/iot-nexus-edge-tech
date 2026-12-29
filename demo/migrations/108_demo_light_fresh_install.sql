-- A demo installed from scratch (2026-12-29, the Raspberry Pi 4 test): the aquarium's migrations run before the
-- demo's, so its 049 / 050 (channel limits, clear faults) and the channels' currents and states land on the
-- demo's light node too - 35 devices of the real board (EdgeX names "aquarium-light-co-*", CAN interface can0), which
-- the demo does not have: its light node is emulated (102, names "-canopen"). They only failed and kept the light
-- control retrying. An installation older than those migrations never got them - nothing to delete there. Idempotent.
BEGIN;

DELETE FROM devices d
 USING nodes n
 WHERE n.id = d.node_id AND n.seed_key = 'aquarium-light-control-01'
   AND d.edgex_device_name LIKE 'aquarium-light-co-%';

COMMIT;
