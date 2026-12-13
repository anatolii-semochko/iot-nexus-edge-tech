-- The demo's units in their information popups (iot AGENTS_TO_DO.md
-- 2026-10-20, X1): the wind turbines' model (NPS 100C-24 since 012 - the
-- others are their node type's first model), and where everything stands
-- around the site on the south-eastern edge of Kassel (fields by Lohfelden;
-- the weather's forecast is the city's): the PV
-- fields in rows, the turbines apart, the batteries, the meters and the
-- heating at the buildings. Illustrative positions. Only where not set.
BEGIN;

UPDATE nodes SET model = 'nps-100c-24' WHERE type = 'wind-turbine' AND seed_key LIKE 'ef-%' AND model IS NULL;

-- PV blocks: 7 a row, 17 m apart along a row, 13 m between rows
WITH pv AS (
  SELECT id, split_part(seed_key, '-', 2) AS field,
         row_number() OVER (PARTITION BY split_part(seed_key, '-', 2) ORDER BY seed_key) - 1 AS n
  FROM nodes WHERE type = 'pv-inverter' AND seed_key LIKE 'ef-%'
)
UPDATE nodes SET
  latitude = CASE pv.field WHEN 'field1' THEN 51.2871 WHEN 'field2' THEN 51.2871 ELSE 51.28415 END - floor(pv.n / 7) * 0.00012,
  longitude = CASE pv.field WHEN 'field1' THEN 9.5295 WHEN 'field2' THEN 9.5365 ELSE 9.53465 END + (pv.n % 7) * 0.00025
FROM pv WHERE nodes.id = pv.id AND nodes.latitude IS NULL;

-- the turbines: Field 1's in a line north-west, Field 2's east
WITH wt AS (
  SELECT id, split_part(seed_key, '-', 2) AS field,
         row_number() OVER (PARTITION BY split_part(seed_key, '-', 2) ORDER BY seed_key) - 1 AS n
  FROM nodes WHERE type = 'wind-turbine' AND seed_key LIKE 'ef-%'
)
UPDATE nodes SET
  latitude = CASE wt.field WHEN 'field1' THEN 51.2909 ELSE 51.2885 END,
  longitude = CASE wt.field WHEN 'field1' THEN 9.5253 ELSE 9.5443 END + wt.n * 0.0036
FROM wt WHERE nodes.id = wt.id AND nodes.latitude IS NULL;

-- the batteries' container, the meters, the heating plant
UPDATE nodes SET latitude = 51.2844, longitude = 9.5341 + (substring(seed_key FROM '[0-9]+$')::int - 1) * 0.00006
WHERE seed_key LIKE 'ef-battery%' AND latitude IS NULL;
UPDATE nodes SET latitude = 51.2842, longitude = 9.5335 WHERE seed_key IN ('ef-consumption', 'grid-meter-01') AND latitude IS NULL;
UPDATE nodes SET latitude = 51.2834, longitude = 9.5359 + (substring(seed_key FROM '[0-9]+$')::int - 1) * 0.00008
WHERE seed_key LIKE 'ht-pump%' AND latitude IS NULL;
UPDATE nodes SET latitude = 51.28365, longitude = 9.5356 WHERE seed_key LIKE 'ht-tank%' AND latitude IS NULL;

COMMIT;
