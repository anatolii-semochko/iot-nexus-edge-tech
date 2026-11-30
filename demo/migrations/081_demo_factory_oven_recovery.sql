-- The demo oven's recovery after a load at the showcase pace (2026-11-30, iot AGENTS_TO_DO.md - the user: its
-- lamp red after each load): the door's and the cold parts' heat out, the chamber heats back in ~20 s (its heat 20
-- times faster - migration 079); off its band longer than 1 min only is a fault (the warning, the red lamp; the
-- package's default 15 min). Idempotent.
BEGIN;

UPDATE processes
SET config = config || jsonb_build_object(
    'oven', coalesce(config->'oven', '{}'::jsonb) || jsonb_build_object('recoverMin', 1)),
  updated_at = now()
WHERE kind = 'drying-oven';

COMMIT;
