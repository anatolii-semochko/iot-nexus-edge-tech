-- The demo's aquariums as a business shows them (iot AGENTS_TO_DO.md
-- 2026-10-19 / 21, C6): Planted Tank -> "Planted Aquascape" 800 l (a Dutch
-- planted tank, the lobby), Community Tank -> "Cichlid Tank" 450 l (the
-- meeting room), Betta Bowl -> "Calm Tank" 250 l (slow, peaceful fish -
-- the break room). The nodes, the processes, the Dashboard cards renamed;
-- the tanks' equipment sized to their volume (surface, depth, heater,
-- pump). Only while the old names are there.
BEGIN;

CREATE TEMP TABLE renamed (old text, new text) ON COMMIT DROP;
INSERT INTO renamed VALUES ('Planted Tank', 'Planted Aquascape'), ('Community Tank', 'Cichlid Tank'), ('Betta Bowl', 'Calm Tank');

UPDATE nodes n SET name = r.new || substr(n.name, length(r.old) + 1), updated_at = now()
FROM renamed r WHERE n.name = r.old OR n.name LIKE r.old || ' %';
UPDATE processes p SET name = r.new || substr(p.name, length(r.old) + 1), updated_at = now()
FROM renamed r WHERE p.name = r.old OR p.name LIKE r.old || ' %';
UPDATE dashboard_cards c SET title = r.new, updated_at = now()
FROM renamed r WHERE c.title = r.old;

UPDATE processes SET config = config || jsonb_build_object('equipment', config->'equipment' || jsonb_build_object(
  'volumeL', 800, 'surfaceLengthCm', 200, 'surfaceWidthCm', 60, 'waterDepthCm', 60, 'heaterWatts', 400, 'pumpMaxLph', 3500))
WHERE name = 'Planted Aquascape Control' AND (config->'equipment'->>'volumeL')::numeric <> 800;
UPDATE processes SET config = config || jsonb_build_object('equipment', config->'equipment' || jsonb_build_object(
  'volumeL', 450, 'surfaceLengthCm', 150, 'surfaceWidthCm', 60, 'waterDepthCm', 50, 'heaterWatts', 300, 'pumpMaxLph', 2400, 'pumpWatts', 45))
WHERE name = 'Cichlid Tank Control' AND (config->'equipment'->>'volumeL')::numeric <> 450;
UPDATE processes SET config = config || jsonb_build_object('equipment', config->'equipment' || jsonb_build_object(
  'volumeL', 250, 'surfaceLengthCm', 100, 'surfaceWidthCm', 50, 'waterDepthCm', 50, 'heaterWatts', 150))
WHERE name = 'Calm Tank Control' AND (config->'equipment'->>'volumeL')::numeric <> 250;

COMMIT;
