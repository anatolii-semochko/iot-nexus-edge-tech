-- The seasons' own curves (2026-11-10): "Winter Day" and "Summer Day" already existed in the light's seeded
-- library, so 049 found them and didn't make its own - the seasons' daily profiles ran the seed's shapes (a
-- 40 W and a 110 W peak on the server). Given the shapes 049 meant, at 051's 255 W peak: winter - full power
-- 08:30-17:30, an hour's ramp each side; summer - 08:00-20:00, ninety minutes' ramps; every half hour, smooth.
BEGIN;

UPDATE power_curves c
SET step_minutes = 30,
    calc_method = 'smooth',
    description = v.description,
    points = (SELECT jsonb_agg(jsonb_build_object('minute', m,
               'powerWatts', round(((0.3 + 26.7
                 * least(1, greatest(0, (m - v.on_min) / v.ramp::numeric))
                 * least(1, greatest(0, (v.off_min - m) / v.ramp::numeric))) * 255 / 27)::numeric, 1)) ORDER BY m)
              FROM generate_series(0, 1410, 30) AS m),
    updated_at = now()
FROM processes p,
  (VALUES
    ('Winter Day', 'A short winter day: 08:30-17:30 at full power, an hour''s ramp each side', 450, 1110, 60),
    ('Summer Day', 'A long summer day: 08:00-20:00 at full power, ninety minutes'' ramps', 390, 1290, 90)
  ) AS v(name, description, on_min, off_min, ramp)
WHERE p.id = c.process_id AND p.kind = 'aquarium-light-control' AND p.name = 'Planted Aquascape Light'
  AND c.name = v.name;

COMMIT;
