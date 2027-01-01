-- The batteries' monitor with a month already counted (2026-12-31): the demo's counters as the process would have written
-- them, from each unit's own simulated capacity and efficiency (110) - else it measures for days before it shows
-- anything. Only where nothing is counted yet. Idempotent.
BEGIN;

INSERT INTO battery_health (process_id, node_id, counters)
SELECT p.id, n.id, jsonb_build_object(
  'since', (extract(epoch FROM now() - interval '30 days') * 1000)::bigint,
  'dischargedKwh', round(u.cycles * b.capacity, 1),
  'chargedKwh', round(u.cycles * b.capacity / (b.eff * b.eff), 1),
  'charge', jsonb_build_object('pct', 300, 'kwh', round(3 * b.capacity * b.factor / b.eff, 2)),
  'discharge', jsonb_build_object('pct', 300, 'kwh', round(3 * b.capacity * b.factor * b.eff, 2)))
FROM processes p
CROSS JOIN LATERAL (
  SELECT (x->>'nodeId')::int AS node_id, (x->>'capacityKwh')::numeric AS capacity,
         COALESCE((x->>'capacityFactor')::numeric, 1) AS factor, COALESCE((x->>'efficiency')::numeric, 0.97) AS eff
  FROM jsonb_array_elements(p.config->'batteries') AS x) AS b
JOIN nodes n ON n.id = b.node_id
JOIN (VALUES ('ef-battery01', 24.9), ('ef-battery02', 26.4), ('ef-battery03', 23.1), ('ef-battery04', 25.8)) AS u(seed_key, cycles) ON u.seed_key = n.seed_key
WHERE p.kind = 'energy-field'
ON CONFLICT (process_id, node_id) DO NOTHING;

COMMIT;
