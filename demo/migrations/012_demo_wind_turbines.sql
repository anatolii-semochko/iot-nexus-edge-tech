-- The demo's Energy Field: the four small Braun ANTARIS turbines (3.7 / 6.5 kW,
-- next to nothing beside 280 kW of PV) replaced by mid-size ones (iot
-- AGENTS_TO_DO.md 2026-10-20): Northern Power Systems NPS 100C-24 - 95 kW,
-- rotor 24.4 m, hub 37 m, cut-in 3 m/s, rated at 12 m/s, cut-out 25 m/s,
-- 59 rpm (nexus-edge Library node type wind-turbine). Same nodes and devices -
-- only the process's turbine specs. With ~380 kW of wind the grid connection's
-- export limit grows to 450 kW. Idempotent.
BEGIN;

UPDATE processes
SET config = jsonb_set(config, '{turbines}', (
  SELECT jsonb_agg(t.item || jsonb_build_object(
           'model', 'NPS 100C-24', 'ratedKw', 95, 'cutInMs', 3, 'ratedMs', 12, 'cutOutMs', 25, 'ratedRpm', 59, 'hubHeightM', 37)
         ORDER BY t.ord)
  FROM jsonb_array_elements(config->'turbines') WITH ORDINALITY AS t (item, ord)))
WHERE kind = 'energy-field'
  AND EXISTS (SELECT 1 FROM jsonb_array_elements(config->'turbines') AS t (item) WHERE t.item->>'model' LIKE 'ANTARIS%');

UPDATE processes SET config = config || jsonb_build_object('limits', jsonb_build_object('maxImportKw', 250, 'maxExportKw', 450))
WHERE kind = 'energy-grid' AND config->'limits' = jsonb_build_object('maxImportKw', 250, 'maxExportKw', 300);

COMMIT;
