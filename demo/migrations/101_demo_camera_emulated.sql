-- The AI camera on the device emulator (2026-12-21, iot PLAN_SIMULATION.md): the emulator's device-broker line is
-- the camera on the MQTT broker (its own client, its Last Will). Its simulated twins go - a frame uploaded on its
-- Devices page reaches the emulated camera, which publishes it as the real one; the device-service stores it. The
-- broker's bus record names the emulator (it emulates only the nodes of its config - a real node on the same
-- broker is not its). Idempotent.
BEGIN;

UPDATE devices SET edgex_device_name_simulated = NULL
 WHERE edgex_device_name IN ('ai-camera-01-image-caster', 'ai-camera-01-result-receiver');

UPDATE buses
   SET settings = settings || '{"emulator": "http://device-emulator:8090/lines/device-broker"}'::jsonb,
       description = 'The network nodes'' MQTT broker: the AI camera (emulated by the device emulator) and its result '
                     'receiver.',
       updated_at = now()
 WHERE transport = 'mqtt' AND link = 'tcp://device-mqtt-broker:1883';

COMMIT;
