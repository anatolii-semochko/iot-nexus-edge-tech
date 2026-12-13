-- The planted 800 l tank's light made powerful (iot AGENTS_TO_DO.md
-- 2026-10-23: the Dutch planted tank in the owner's kitchen-living room -
-- "a powerful light, 7 channels, plant"): its seven channels (the eighth,
-- Spare, stays off) 20 -> 60 W each - 420 W, ~0.5 W per litre - and the
-- day's energy (whDay) 600 -> 1800 Wh. Both x3: the profiles' shape and
-- their headroom to the channels' maxima stay as they were; the light
-- node's channel devices' range (capabilities.max) with them. The process
-- named after its tank. Only while the channels are still 20 W.
BEGIN;

UPDATE devices d
SET capabilities = d.capabilities || jsonb_build_object('max', (d.capabilities->>'max')::numeric * 3), updated_at = now()
FROM processes p
WHERE p.kind = 'aquarium-light-control'
  AND d.node_id = (p.config->>'lightNodeId')::int
  AND d.capabilities->>'role' ~ '^light-(target|actual)-[0-9]+$'
  AND (d.capabilities->>'max')::numeric = 20
  AND NOT EXISTS (
    SELECT 1 FROM jsonb_array_elements(p.config->'mainChannels') c WHERE (c->>'maxPowerWatts')::numeric <> 20);

UPDATE processes
SET name = 'Planted Aquascape Light',
    config = config || jsonb_build_object(
      'whDay', round((config->>'whDay')::numeric * 3),
      'mainChannels', (
        SELECT jsonb_agg(c || jsonb_build_object('maxPowerWatts', (c->>'maxPowerWatts')::numeric * 3) ORDER BY i)
        FROM jsonb_array_elements(config->'mainChannels') WITH ORDINALITY AS e (c, i))),
    updated_at = now()
WHERE kind = 'aquarium-light-control'
  AND NOT EXISTS (
    SELECT 1 FROM jsonb_array_elements(config->'mainChannels') c WHERE (c->>'maxPowerWatts')::numeric <> 20);

COMMIT;
