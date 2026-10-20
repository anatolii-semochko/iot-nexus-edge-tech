-- The demo's main light runs a daily profile from the start (the aquarium
-- project leaves the choice to a person - its light process answers "no
-- active profile configured yet" until then). A daily profile is a
-- `light_programs` row: a power curve for the day's shape plus periods,
-- each painting its stretch with a light template's spectrum. The demo's
-- own "Demo Day" - a curve of its own with the seeded templates Moonlight /
-- Sunrise / Sunny Day / Sunset, all by name. The curve is the seeded
-- "Natural Day" shape scaled to the demo light's channels (20 W each): a
-- period whose spectrum share of a curve point exceeds a channel's max is
-- flagged as clipping, while the day's real output is scaled to WHDAY
-- anyway - so only the shape matters, not the curve's own watts. The MPT
-- columns are filled by the light plugin once the project migrations are
-- applied (aquarium-light-control mpt.ts recalcAll).
BEGIN;

INSERT INTO power_curves (name, description, step_minutes, calc_method, points)
SELECT 'Demo Day', 'Natural Day scaled to the demo light (peak 27 W)', c.step_minutes, c.calc_method,
  (SELECT jsonb_agg(jsonb_build_object('minute', (p->>'minute')::int,
                                       'powerWatts', round(((p->>'powerWatts')::numeric * 0.3), 2))
                    ORDER BY (p->>'minute')::int)
   FROM jsonb_array_elements(c.points) p)
FROM power_curves c
WHERE c.name = 'Natural Day'
  AND NOT EXISTS (SELECT 1 FROM power_curves WHERE name = 'Demo Day');

INSERT INTO light_programs (name, description, power_curve_id, periods)
SELECT 'Demo Day', 'Moonlit night, sunrise, a sunny day and a sunset',
  c.id,
  jsonb_build_array(
    jsonb_build_object('start', 0,    'end', 360,  'lightProfileId', moon.id),
    jsonb_build_object('start', 360,  'end', 540,  'lightProfileId', rise.id),
    jsonb_build_object('start', 540,  'end', 1080, 'lightProfileId', sun.id),
    jsonb_build_object('start', 1080, 'end', 1260, 'lightProfileId', sunset.id),
    jsonb_build_object('start', 1260, 'end', 1440, 'lightProfileId', moon.id))
FROM power_curves c,
  light_templates moon, light_templates rise, light_templates sun, light_templates sunset
WHERE c.name = 'Demo Day'
  AND moon.name = 'Moonlight' AND rise.name = 'Sunrise'
  AND sun.name = 'Sunny Day' AND sunset.name = 'Sunset'
  AND NOT EXISTS (SELECT 1 FROM light_programs WHERE name = 'Demo Day');

UPDATE processes
SET config = config || jsonb_build_object(
  'activeProfileType', 'dailyProfile',
  'activeProfileId', (SELECT id FROM light_programs WHERE name = 'Demo Day'))
WHERE kind = 'aquarium-light-control'
  AND NOT (config ? 'activeProfileId')
  AND EXISTS (SELECT 1 FROM light_programs WHERE name = 'Demo Day');

COMMIT;
