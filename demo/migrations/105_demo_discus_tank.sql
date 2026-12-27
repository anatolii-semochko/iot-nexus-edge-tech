-- "Cichlid Tank" -> "Discus Tank" (the user, 2026-12-27: the tank's photo
-- is the author's own discus tank): the nodes, the processes, the Dashboard
-- cards, its light's devices (their EdgeX names too - registered from
-- extra-res/devices/discus-light-devices.yaml; the history stays, it goes by
-- the device's id), the day curve and profile, the Daylight template's
-- description. What already has the new name is left as it is. EdgeX keeps
-- the old names' registrations until they are removed from core-metadata
-- (AGENTS.md).
BEGIN;

UPDATE nodes
SET name = replace(replace(name, 'Cichlid Tank', 'Discus Tank'), 'cichlid-light', 'discus-light'),
    seed_key = replace(seed_key, 'cichlid-light', 'discus-light'), updated_at = now()
WHERE name LIKE 'Cichlid Tank%' OR name LIKE 'cichlid-light%' OR seed_key LIKE 'cichlid-light%';

UPDATE devices
SET name = replace(name, 'cichlid-light', 'discus-light'),
    edgex_device_name = replace(edgex_device_name, 'cichlid-light', 'discus-light'),
    edgex_device_name_simulated = replace(edgex_device_name_simulated, 'cichlid-light', 'discus-light'), updated_at = now()
WHERE name LIKE 'cichlid-light%' OR edgex_device_name LIKE 'cichlid-light%';

UPDATE processes SET name = replace(name, 'Cichlid Tank', 'Discus Tank'), updated_at = now() WHERE name LIKE 'Cichlid Tank%';
UPDATE dashboard_cards SET title = 'Discus Tank', updated_at = now() WHERE title = 'Cichlid Tank';

UPDATE power_curves SET name = 'Discus Day', updated_at = now() WHERE name = 'Cichlid Day';
UPDATE light_programs SET name = 'Discus Day', updated_at = now() WHERE name = 'Cichlid Day';
UPDATE light_templates SET description = 'Bright white with blue - the colours of the discus', updated_at = now()
WHERE description = 'Bright white with blue - the cichlids'' colours';

COMMIT;
