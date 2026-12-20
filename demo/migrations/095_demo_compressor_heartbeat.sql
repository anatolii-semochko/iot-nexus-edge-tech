-- The air compressor's node is a CANopen node on the demo (node 5 on the software bus, canopen-sim - its type
-- says Modbus TCP): its heartbeat (0x705 every 1 s) consumed with a 3 s consumer time (iot PLAN_LIVENESS.md) -
-- the node's own bus_config.heartbeat, which the API puts on its devices in EdgeX at start
-- (nodeHeartbeatReconcile.ts). Idempotent.
UPDATE nodes
   SET bus_config = coalesce(bus_config, '{}'::jsonb) || '{"heartbeat": {"timeoutMs": 3000}}'::jsonb
 WHERE type = 'air-compressor' AND NOT coalesce(bus_config, '{}'::jsonb) ? 'heartbeat';
