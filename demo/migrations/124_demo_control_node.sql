-- The demo's control node (iot AGENTS_TO_DO.md 2027-01-02, the user: the Resource Monitor with all its data): the
-- Raspberry Control Node board simulated - the node with its virtual devices (extra-res/devices/
-- control-node-virtual-devices.yaml), the same `control-node` process a real board has (the limits and the fan curve
-- on the cabinet's temperature), and `demo-control-node` that writes the readings (plugins/demo-control-node).
-- Migration 001 removed the aquarium's own, real board's node; this one has its own seed_key.
BEGIN;

INSERT INTO nodes (type, name, seed_key, location, simulated)
VALUES ('control-node', 'Control node', 'demo-control-node', 'Server cabinet', true)
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT v.type, v.name, n.id, 'virtual', v.edgex, v.caps::jsonb
FROM (VALUES
  ('led', 'Green LED', 'demo-control-node-led-green', '{"readOnly": true, "edgexResource": "LedGreen", "color": "#1b9e3e"}'),
  ('led', 'Yellow LED', 'demo-control-node-led-yellow', '{"readOnly": true, "edgexResource": "LedYellow", "color": "#f9b115"}'),
  ('led', 'Red LED', 'demo-control-node-led-red', '{"readOnly": true, "edgexResource": "LedRed", "color": "#e55353"}'),
  ('passive-buzzer', 'Buzzer', 'demo-control-node-buzzer', '{"readOnly": true, "edgexResource": "Buzzer"}'),
  ('button', 'Mute button', 'demo-control-node-mute-button', '{"readOnly": true, "edgexResource": "Button"}'),
  ('temperature', 'Cabinet temperature', 'demo-control-node-temperature', '{"readOnly": true, "edgexResource": "Temperature"}'),
  ('humidity', 'Cabinet humidity', 'demo-control-node-humidity', '{"readOnly": true, "edgexResource": "Humidity"}'),
  ('voltage', 'Supply 5 V', 'demo-control-node-voltage', '{"readOnly": true, "edgexResource": "Voltage"}'),
  ('current', 'Supply current', 'demo-control-node-current', '{"readOnly": true, "edgexResource": "Current"}'),
  ('power', 'Supply power', 'demo-control-node-power', '{"readOnly": true, "edgexResource": "Power"}'),
  ('fan', 'Fan', 'demo-control-node-fan', '{"edgexResource": "FanSpeed", "min": 0, "max": 100, "step": 1, "unit": "%"}'),
  ('fan', 'Fan duty', 'demo-control-node-fan-duty', '{"readOnly": true, "edgexResource": "FanDuty", "unit": "%"}'),
  ('led', 'Fan failsafe', 'demo-control-node-fan-failsafe', '{"readOnly": true, "edgexResource": "FanFailsafe", "color": "#e55353"}'),
  ('pulse', 'Pulse', 'demo-control-node-pulse', '{"edgexResource": "Pulse"}'),
  ('heartbeat', 'Heartbeat', 'demo-control-node-heartbeat', '{"readOnly": true, "edgexResource": "Heartbeat"}')
) AS v(type, name, edgex, caps)
CROSS JOIN (SELECT id FROM nodes WHERE seed_key = 'demo-control-node') AS n
ON CONFLICT (edgex_device_name) DO NOTHING;

INSERT INTO processes (name, group_id, type, kind, actions, config)
SELECT 'Control node', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'control-node', ARRAY[]::text[],
  jsonb_build_object(
    'nodeId', (SELECT id FROM nodes WHERE seed_key = 'demo-control-node'),
    'ledGreenDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-led-green'),
    'ledYellowDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-led-yellow'),
    'ledRedDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-led-red'),
    'buzzerDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-buzzer'),
    'muteDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-mute-button'),
    'temperatureDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-temperature'),
    'humidityDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-humidity'),
    'voltageDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-voltage'),
    'currentDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-current'),
    'powerDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-power'),
    'fanDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-fan'),
    'fanDutyDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-fan-duty'),
    'fanFailsafeDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-fan-failsafe'),
    'pulseDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-pulse'),
    'heartbeatDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-heartbeat')
  ) || '{
    "envTempMin": 10, "envTempWarnMin": 15, "envTempWarnMax": 35, "envTempMax": 40,
    "envHumidityMin": 10, "envHumidityWarnMin": 20, "envHumidityWarnMax": 80, "envHumidityMax": 90,
    "supplyVoltMin": 4.75, "supplyVoltWarnMin": 4.9, "supplyVoltWarnMax": 5.4, "supplyVoltMax": 5.5,
    "fanMode": "auto", "fanSource": "enclosure", "fanManualPercent": 50, "fanHysteresisC": 1,
    "fanCurve": [{"t": 24, "p": 0}, {"t": 28, "p": 25}, {"t": 33, "p": 60}, {"t": 38, "p": 100}]
  }'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'control-node');

INSERT INTO processes (name, group_id, type, kind, actions, config)
SELECT 'Control node simulation', (SELECT id FROM process_groups WHERE name = 'System'), 'permanent', 'demo-control-node', ARRAY[]::text[],
  jsonb_build_object(
    'ledGreenDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-led-green'),
    'ledYellowDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-led-yellow'),
    'ledRedDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-led-red'),
    'buzzerDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-buzzer'),
    'muteDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-mute-button'),
    'temperatureDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-temperature'),
    'humidityDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-humidity'),
    'voltageDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-voltage'),
    'currentDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-current'),
    'powerDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-power'),
    'fanDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-fan'),
    'fanDutyDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-fan-duty'),
    'fanFailsafeDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-fan-failsafe'),
    'heartbeatDeviceId', (SELECT id FROM devices WHERE edgex_device_name = 'demo-control-node-heartbeat')
  )
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'demo-control-node');

COMMIT;
