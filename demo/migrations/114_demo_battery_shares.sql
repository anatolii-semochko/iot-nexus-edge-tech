-- The four storage units differ so that it is seen (2026-12-31, the user): each takes its own part of the array's power and
-- is charged to its own upper bound. The plant's bound 95 -> 96 (only where it still is 95): the array's mean stays near
-- the earlier 95, so the Ledger's plan and money do too. A value already set is kept. Idempotent.
BEGIN;

UPDATE processes p
SET config = jsonb_set(
  CASE WHEN p.config->'strategy'->>'socMaxPct' = '95' THEN jsonb_set(p.config, '{strategy,socMaxPct}', '96') ELSE p.config END,
  '{batteries}', (
  SELECT jsonb_agg(COALESCE(own.v, '{}'::jsonb) || b.item ORDER BY b.ord)
  FROM jsonb_array_elements(p.config->'batteries') WITH ORDINALITY AS b(item, ord)
  LEFT JOIN nodes n ON n.id = (b.item->>'nodeId')::int
  LEFT JOIN (VALUES
    ('ef-battery01', '{"loadShare": 0.97, "socMaxPct": 95}'::jsonb),
    ('ef-battery02', '{"loadShare": 1.1, "socMaxPct": 93}'::jsonb),
    ('ef-battery03', '{"loadShare": 0.88, "socMaxPct": 96}'::jsonb),
    ('ef-battery04', '{"loadShare": 1.05, "socMaxPct": 94}'::jsonb)
  ) AS own(seed_key, v) ON own.seed_key = n.seed_key))
WHERE p.kind = 'energy-field' AND jsonb_array_length(p.config->'batteries') > 0;

COMMIT;
