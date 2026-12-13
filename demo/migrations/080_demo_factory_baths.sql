-- The demo line's baths at the showcase pace, by their kind (2026-11-30, iot AGENTS_TO_DO.md - the user: the
-- anodizing's timer seen in a bath every time): each chemical bath 10 s, each rinse 3 s; the coating grows 270
-- times faster (`coatingScale` - the real 45 min of anodizing in 10 s, the bars still at ~20 um). Idempotent.
BEGIN;

UPDATE processes
SET config = jsonb_set(config, '{recipe}', (
      SELECT jsonb_agg(s || jsonb_build_object('minutes',
        CASE WHEN config->'baths'->((s->>'bath')::int)->>'role' = 'rinse' THEN 3.0 / 60 ELSE 10.0 / 60 END) ORDER BY ord)
      FROM jsonb_array_elements(config->'recipe') WITH ORDINALITY AS x(s, ord)))
    || jsonb_build_object('coatingScale', 270),
  updated_at = now()
WHERE kind = 'anodizing-line' AND jsonb_typeof(config->'recipe') = 'array';

COMMIT;
