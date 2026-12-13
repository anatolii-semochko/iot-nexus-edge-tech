-- The cichlid light's day curve halved (iot AGENTS_TO_DO.md 2026-10-23):
-- 028's "Cichlid Day" peaked at 100 W - its Daylight template's white share
-- (80 %) asked 80 W of a 40 W channel, a conflict (the light's warning).
-- Peak 50 W: every period within its channels; the day's shape the same
-- (the output is scaled to whDay anyway). Only while it still peaks at 100.
BEGIN;

UPDATE power_curves c
SET points = (SELECT jsonb_agg(p || jsonb_build_object('powerWatts', (p->>'powerWatts')::numeric / 2) ORDER BY (p->>'minute')::int)
              FROM jsonb_array_elements(c.points) p),
    updated_at = now()
FROM processes l
WHERE l.id = c.process_id AND l.kind = 'aquarium-light-control' AND l.name = 'Cichlid Tank Light'
  AND c.name = 'Cichlid Day'
  AND (SELECT max((p->>'powerWatts')::numeric) FROM jsonb_array_elements(c.points) p) = 100;

COMMIT;
