-- Node liveness (iot PLAN_LIVENESS.md, 2026-12-20): the demo's nodes on a real bus - the air compressor (CANopen
-- node 5, its heartbeat consumed), the drying oven (its PLC on Modbus TCP) and the grid meter (Modbus TCP) - are
-- watched by Heartbeating Control. Their state is drawn from their devices' EdgeX OperatingStates (all of them
-- DOWN - the node lost: an error; some - a warning); the timing lives at the devices, so the thresholds' tick
-- counts are not read for a node - only whether and how loudly. Only a node nobody has set up yet ('{}').
-- Idempotent.
UPDATE nodes
   SET heartbeat_control = '{"stoppable": true, "warning": {"level": 1, "numberSkippedTicks": 3}, "error": {"level": 1, "numberSkippedTicks": 10}}'::jsonb
 WHERE type IN ('air-compressor', 'drying-oven', 'grid-meter')
   AND heartbeat_control = '{}'::jsonb;
