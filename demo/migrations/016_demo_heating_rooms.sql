-- The demo's rooms differ (iot AGENTS_TO_DO.md 2026-10-20): 013 gave every
-- fan coil's room the same heat loss, heat capacity and gains - so the same
-- temperature everywhere. Now each its own: the loss 0.13-0.25 kW/K (size,
-- windows, an outer corner), the capacity 4-6.4 kWh/K, the gains 0.36-0.96
-- kW (people, computers); the meeting room and the lab warmer by their
-- setpoint. Only once (while the rooms are all alike).
BEGIN;

UPDATE processes
SET config = jsonb_set(config, '{consumers}', (
  SELECT jsonb_agg(
           c.item || jsonb_build_object(
             'room', jsonb_build_object(
               'uaKwK', round((0.13 + ((c.ord * 3) % 7) * 0.02)::numeric, 3),
               'capacityKwhK', round((4 + ((c.ord * 2) % 5) * 0.6)::numeric, 2),
               'gainsKw', round((0.36 + ((c.ord * 4) % 5) * 0.15)::numeric, 2)))
           || CASE WHEN c.item->>'name' IN ('Meeting room', 'Lab') THEN jsonb_build_object('setpointC', jsonb_build_object('heating', 22, 'cooling', 23)) ELSE '{}'::jsonb END
           ORDER BY c.ord)
  FROM jsonb_array_elements(config->'consumers') WITH ORDINALITY AS c (item, ord)))
WHERE kind = 'heating-control'
  AND (SELECT count(DISTINCT c.item->'room') FROM jsonb_array_elements(config->'consumers') AS c (item)) = 1;

COMMIT;
