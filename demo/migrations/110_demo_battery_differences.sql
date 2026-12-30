-- The four storage units stop running alike (2026-12-30, the user): each gets its own real capacity against the
-- nameplate and its own one-way efficiency, as the PV blocks and the turbines have their yield factors (053). The mean is
-- close to the nameplate - the Ledger's plan and money stay as they were. A value already set is kept. Idempotent.
BEGIN;

UPDATE processes p
SET config = jsonb_set(p.config, '{batteries}', (
  SELECT jsonb_agg(COALESCE(own.v, '{}'::jsonb) || b.item ORDER BY b.ord)
  FROM jsonb_array_elements(p.config->'batteries') WITH ORDINALITY AS b(item, ord)
  LEFT JOIN nodes n ON n.id = (b.item->>'nodeId')::int
  LEFT JOIN (VALUES
    ('ef-battery01', '{"capacityFactor": 1.01, "efficiency": 0.972}'::jsonb),
    ('ef-battery02', '{"capacityFactor": 0.94, "efficiency": 0.962}'::jsonb),
    ('ef-battery03', '{"capacityFactor": 1.04, "efficiency": 0.975}'::jsonb),
    ('ef-battery04', '{"capacityFactor": 0.98, "efficiency": 0.966}'::jsonb)
  ) AS own(seed_key, v) ON own.seed_key = n.seed_key))
WHERE p.kind = 'energy-field' AND jsonb_array_length(p.config->'batteries') > 0;

COMMIT;
