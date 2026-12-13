-- The service visits' probe calibrations held their points as bare reference values ([7, 4]) - History ->
-- Calibration showed "NaN -> NaN" (2026-11-13). A calibration record is the wizard's: each point - the
-- probe's reading and the reference, then the correction (one point - an offset; two - slope and offset).
-- The records made so far get readings drifting a little from the references (within +-3 %, by the
-- record's id); the visits and the history seed write them so from now on (demo-maintenance
-- calibrationData).
WITH src AS (
  SELECT id, data,
         ((id * 37) % 61 - 30) / 1000.0 AS drift,
         ARRAY(SELECT (v)::numeric FROM jsonb_array_elements_text(data->'points') AS v) AS refs
    FROM aquarium_calibrations
   WHERE jsonb_typeof(data->'points') = 'array'
     AND jsonb_typeof(data->'points'->0) = 'number'
), pts AS (
  SELECT id, data, refs,
         ARRAY(SELECT round(r * (1 + drift + (k - 1) * drift * 0.15), 3)
                 FROM unnest(refs) WITH ORDINALITY AS u(r, k) ORDER BY k) AS reads
    FROM src
)
UPDATE aquarium_calibrations c
   SET data = c.data
     || jsonb_build_object('points', (SELECT jsonb_agg(jsonb_build_object('reading', p.reads[k], 'reference', p.refs[k]) ORDER BY k)
                                        FROM generate_subscripts(p.refs, 1) AS k))
     || CASE
          WHEN array_length(p.refs, 1) = 1
            THEN jsonb_build_object('slope', 1, 'offset', round(p.refs[1] - p.reads[1], 3))
          WHEN array_length(p.refs, 1) >= 2 AND p.reads[2] <> p.reads[1]
            THEN jsonb_build_object(
                   'slope', round((p.refs[2] - p.refs[1]) / (p.reads[2] - p.reads[1]), 3),
                   'offset', round(p.refs[1] - (p.refs[2] - p.refs[1]) / (p.reads[2] - p.reads[1]) * p.reads[1], 3))
          ELSE '{}'::jsonb
        END
  FROM pts p
 WHERE c.id = p.id;
