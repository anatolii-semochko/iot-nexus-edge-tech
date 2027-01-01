-- The four storage units' age for the batteries' monitor (2026-12-31): the cycles each made before the monitor began to
-- count - in step with their real capacity (110). A value already set is kept. Idempotent.
BEGIN;

UPDATE processes p
SET config = jsonb_set(p.config, '{batteries}', (
  SELECT jsonb_agg(COALESCE(own.v, '{}'::jsonb) || b.item ORDER BY b.ord)
  FROM jsonb_array_elements(p.config->'batteries') WITH ORDINALITY AS b(item, ord)
  LEFT JOIN nodes n ON n.id = (b.item->>'nodeId')::int
  LEFT JOIN (VALUES
    ('ef-battery01', '{"cyclesBefore": 720}'::jsonb),
    ('ef-battery02', '{"cyclesBefore": 1890}'::jsonb),
    ('ef-battery03', '{"cyclesBefore": 310}'::jsonb),
    ('ef-battery04', '{"cyclesBefore": 1240}'::jsonb)
  ) AS own(seed_key, v) ON own.seed_key = n.seed_key))
WHERE p.kind = 'energy-field' AND jsonb_array_length(p.config->'batteries') > 0;

COMMIT;
