-- The demo's Siesta / Winter Day / Summer Day once the spectrum shares add up to 100 % (aquarium migration
-- 046, 2026-11-10): the channels allow a far higher curve now - a "Sunny Day" point clips a channel only
-- above 60 W / 22.95 % = 261 W. The curves to a 255 W peak (from 050's 85 W, x3) - most of the editors'
-- scale (the luminaire's 7 x 60 W); the periods' borders moved so no warm spectrum (a sunrise / sunset - one
-- channel at 30-41 %) starts on a full-power point: the sunset after the curve has come down.
BEGIN;

UPDATE power_curves c
SET points = (
      SELECT jsonb_agg(jsonb_build_object('minute', (p->>'minute')::int,
                                          'powerWatts', round((p->>'powerWatts')::numeric * 3, 1))
                       ORDER BY (p->>'minute')::int)
      FROM jsonb_array_elements(c.points) p),
    updated_at = now()
FROM processes pr
WHERE pr.id = c.process_id AND pr.kind = 'aquarium-light-control' AND pr.name = 'Planted Aquascape Light'
  AND c.name IN ('Siesta', 'Winter Day', 'Summer Day')
  AND (SELECT max((p->>'powerWatts')::numeric) FROM jsonb_array_elements(c.points) p) BETWEEN 80 AND 90;

-- the periods: [start, end) of each, the same spectra as before
UPDATE light_programs l
SET periods = (
      SELECT jsonb_agg(jsonb_set(jsonb_set(p, '{start}', to_jsonb(b.s)), '{end}', to_jsonb(b.e)) ORDER BY n)
      FROM jsonb_array_elements(l.periods) WITH ORDINALITY AS q(p, n)
      JOIN (VALUES
        ('Siesta', 1, 0, 390), ('Siesta', 2, 390, 540), ('Siesta', 3, 540, 780), ('Siesta', 4, 780, 870),
        ('Siesta', 5, 870, 960), ('Siesta', 6, 960, 1230), ('Siesta', 7, 1230, 1290), ('Siesta', 8, 1290, 1440),
        ('Winter Day', 1, 0, 420), ('Winter Day', 2, 420, 510), ('Winter Day', 3, 510, 1080),
        ('Winter Day', 4, 1080, 1140), ('Winter Day', 5, 1140, 1440),
        ('Summer Day', 1, 0, 330), ('Summer Day', 2, 330, 480), ('Summer Day', 3, 480, 1260),
        ('Summer Day', 4, 1260, 1320), ('Summer Day', 5, 1320, 1440)
      ) AS b(name, k, s, e) ON b.name = l.name AND b.k = q.n),
    updated_at = now()
FROM processes pr
WHERE pr.id = l.process_id AND pr.kind = 'aquarium-light-control' AND pr.name = 'Planted Aquascape Light'
  AND l.name IN ('Siesta', 'Winter Day', 'Summer Day');

COMMIT;
