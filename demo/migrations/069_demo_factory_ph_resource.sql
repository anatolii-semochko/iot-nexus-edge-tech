-- The demo's metal shop: its pH sensors' EdgeX resource is "PH" (iot AGENTS_TO_DO.md 2026-11-19, seventh part -
-- the core's NexusEdge-Ph profile took the aquarium's name, whose devices were registered with it first); 065
-- seeded the wastewater's pH with "Ph" ("DeviceResource Ph not found" in the device-service). Idempotent.
UPDATE devices
SET capabilities = jsonb_set(capabilities, '{edgexResource}', '"PH"')
WHERE type = 'ph' AND capabilities->>'edgexResource' = 'Ph';
