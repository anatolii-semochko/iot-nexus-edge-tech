-- The aquarium's light as a CANopen node on the device emulator (2026-12-21, iot PLAN_SIMULATION.md - the
-- platform's own nodes on CANopen; the light's values by PDO): the Planted Aquascape's light node
-- (aquarium-light-control-01) - its 21 devices become physical devices of the CANopen transport at node 10 on the
-- software CAN bus (extra-res/devices/aquarium-light-canopen-devices.yaml, EdgeX names "-canopen"); the measured
-- powers come in its TPDOs. Its simulated twins go - the light simulation's values reach the emulated node over the
-- emulator's channel. The node's bus: CANopen, node 10, its heartbeat watched for 3 s (CiA 301's consumer time).
-- (The rows' names before - the board's -can- or the aquarium's migration 051's -co-.) Idempotent.
BEGIN;

UPDATE devices d
   SET backend = 'physical',
       edgex_device_name = regexp_replace(d.edgex_device_name, '^aquarium-light-(can|co)-', 'aquarium-light-') || '-canopen',
       edgex_device_name_simulated = NULL
  FROM nodes n
 WHERE n.id = d.node_id AND n.seed_key = 'aquarium-light-control-01'
   AND d.type IN ('heartbeat', 'light-power-target', 'light-power-actual', 'light-dimmer')
   AND d.edgex_device_name NOT LIKE '%-canopen';

UPDATE nodes
   SET bus_type = 'canopen',
       bus_config = '{"bus": "tcp://can-hub:7000", "nodeId": 10, "heartbeat": {"timeoutMs": 3000}}'::jsonb
 WHERE seed_key = 'aquarium-light-control-01';

UPDATE buses
   SET description = 'The software CAN bus (can-hub): the air compressor''s CANopen controller (node 5) and the '
                     'aquarium''s light (node 10) - both emulated by the device emulator - and Nexus Edge as node 32.',
       updated_at = now()
 WHERE transport = 'can' AND link = 'tcp://can-hub:7000';

COMMIT;
