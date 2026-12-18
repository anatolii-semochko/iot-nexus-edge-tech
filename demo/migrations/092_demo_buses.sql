-- The demo's buses named (2026-12-18, iot AGENTS_TO_DO - bus records, Communication -> Buses): each link the
-- demo's devices use gets a name and a description; the Modbus links - their request timing (the simulated
-- meter and the soft PLC answer at once on the stack's own network - a short timeout, one retry). The devices
-- are not touched: a record is named by the link they already name. Idempotent.
BEGIN;

INSERT INTO buses (name, transport, link, description, settings) VALUES
  ('Grid meter line', 'modbus', 'tcp://modbus-sim:502',
   'The premises'' grid meter (Modbus TCP, simulated by modbus-sim): power, energy, voltages, frequency.',
   '{"timeoutMs": 500, "retries": 1}'),
  ('Oven PLC', 'modbus', 'tcp://oven-plc:502',
   'The drying oven''s soft PLC (OpenPLC): it holds the heater by the set point; Nexus Edge reads and sets it.',
   '{"timeoutMs": 500, "retries": 1}'),
  ('Shop CAN bus', 'can', 'tcp://can-hub:7000',
   'The software CAN bus (can-hub): the air compressor''s CANopen controller (node 5) and Nexus Edge as node 32.',
   '{}'),
  ('Device broker', 'mqtt', 'tcp://device-mqtt-broker:1883',
   'The network nodes'' MQTT broker: the AI camera and its result receiver.',
   '{}')
ON CONFLICT (transport, link) DO NOTHING;

COMMIT;
