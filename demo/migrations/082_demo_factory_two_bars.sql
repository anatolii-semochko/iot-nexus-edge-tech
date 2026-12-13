-- The demo line holding two bars at once (2026-12-01, iot AGENTS_TO_DO.md - the user: two batches in the line,
-- 20 % to spare): its single hoist needs ~29.4 s to serve the other bar (a move 18.6 s - lift 6, drip 3, one pitch
-- 3.6, lower 6 - and the travel there and back), so a bar's bath must last that long. The model's schedule
-- (anodizing-line model.ts `admits`, played over 1.5 h) admits the second bar from chemical baths 28 s and rinses
-- 11 s; with 20 % to spare and rounded (the user) - each chemical bath 35 s, each rinse 15 s. The coating grows 77
-- times faster (`coatingScale` - the real 45 min of anodizing in 35 s, the bars still at ~20 um). Idempotent.
BEGIN;

UPDATE processes
SET config = jsonb_set(config, '{recipe}', (
      SELECT jsonb_agg(s || jsonb_build_object('minutes',
        CASE WHEN config->'baths'->((s->>'bath')::int)->>'role' = 'rinse' THEN 15.0 / 60 ELSE 35.0 / 60 END) ORDER BY ord)
      FROM jsonb_array_elements(config->'recipe') WITH ORDINALITY AS x(s, ord)))
    || jsonb_build_object('coatingScale', 77),
  updated_at = now()
WHERE kind = 'anodizing-line' AND jsonb_typeof(config->'recipe') = 'array';

COMMIT;
