-- The demo's factory at a showcase pace (2026-11-30, iot AGENTS_TO_DO.md - the user: the demo shows what Nexus
-- Edge's panel can do, the visitors must see motion; the real processes' times do not matter). From the user's
-- test profile (demo/factory-fast.sh, 2026-11-26), tuned:
--  - the CNC cycles 15-40 s (about the operator's round - the machines cut most of the time, he never stands; OEE
--    stays believable), setups and tool changes 30 s, a saw cut 4 s, the bar stock every 10 min;
--  - the line: each bath 5 s (the user, 2026-11-30), the hoist's lift 6 s and drip 3 s, a bar of 5 parts at most
--    every minute, the rectifier's ramp 0.5 s; the coating grows 540 times faster (`coatingScale` - the real 45 min
--    of anodizing in 5 s: the bars still come out at ~20 um, QC's verdict real);
--  - the oven dries 20 s (its chamber's heat 20 times faster), QC inspects 30 s, 5 parts a bar;
--  - the chemicals delivered 10 min after their order (`deliveryAfterMin` - the faster dosing never empties a tank);
--  - the processes step every second (the shop's summary, the utilities, the chemistry every 2 s).
-- Idempotent.
BEGIN;

UPDATE processes
SET config = jsonb_set(config, '{jobs}', (
      SELECT jsonb_agg(j || jsonb_build_object(
        'cycleS', CASE j->>'program' WHEN 'A-12' THEN 40 WHEN 'K-7' THEN 20 WHEN 'P-3' THEN 30 WHEN 'S-4' THEN 15 ELSE 25 END,
        'setupMin', 0.5) ORDER BY ord)
      FROM jsonb_array_elements(config->'jobs') WITH ORDINALITY AS x(j, ord)))
    || jsonb_build_object(
      'spec', coalesce(config->'spec', '{}'::jsonb) || jsonb_build_object('cutS', 4, 'toolChangeMin', 0.5),
      'deliveryEveryMin', 10,
      'simulation', coalesce(config->'simulation', '{}'::jsonb) || jsonb_build_object('intervalSeconds', 1)),
  updated_at = now()
WHERE kind = 'machining' AND jsonb_typeof(config->'jobs') = 'array';

UPDATE processes
SET config = jsonb_set(config, '{recipe}', (
      SELECT jsonb_agg(s || jsonb_build_object('minutes', 5.0 / 60) ORDER BY ord)
      FROM jsonb_array_elements(config->'recipe') WITH ORDINALITY AS x(s, ord)))
    || jsonb_build_object(
      'line', coalesce(config->'line', '{}'::jsonb) || jsonb_build_object('liftS', 6, 'dripS', 3, 'loadEveryMin', 1, 'partsPerBar', 5),
      'rectifier', coalesce(config->'rectifier', '{}'::jsonb) || jsonb_build_object('rampS', 0.5),
      'coatingScale', 540,
      'simulation', coalesce(config->'simulation', '{}'::jsonb) || jsonb_build_object('intervalSeconds', 1)),
  updated_at = now()
WHERE kind = 'anodizing-line' AND jsonb_typeof(config->'recipe') = 'array';

UPDATE processes
SET config = config || jsonb_build_object(
    'oven', coalesce(config->'oven', '{}'::jsonb)
      || jsonb_build_object('dryMin', 20.0 / 60, 'capacityKwhK', 0.006, 'doorLossKwh', 0.03, 'partsKwh', 0.06),
    'simulation', coalesce(config->'simulation', '{}'::jsonb) || jsonb_build_object('intervalSeconds', 1)),
  updated_at = now()
WHERE kind = 'drying-oven';

UPDATE processes
SET config = config || jsonb_build_object(
    'qc', coalesce(config->'qc', '{}'::jsonb) || jsonb_build_object('inspectMin', 0.5, 'partsPerBar', 5),
    'simulation', coalesce(config->'simulation', '{}'::jsonb) || jsonb_build_object('intervalSeconds', 1)),
  updated_at = now()
WHERE kind = 'quality-control';

UPDATE processes
SET config = config || jsonb_build_object('deliveryAfterMin', 10),
  updated_at = now()
WHERE kind = 'chem-wastewater';

UPDATE processes
SET config = config || jsonb_build_object(
    'simulation', coalesce(config->'simulation', '{}'::jsonb) || jsonb_build_object('intervalSeconds', 2)),
  updated_at = now()
WHERE kind IN ('metal-shop', 'shop-utilities', 'chem-wastewater');

COMMIT;
