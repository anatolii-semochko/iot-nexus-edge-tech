-- Siesta (iot AGENTS_TO_DO.md, long task 16, 2026-11-09 - the light article "Siesta"): the planted tank's
-- light day split in two - two bright plateaus of four hours with a three-hour dip between them (4-3-4),
-- the article's experiment. A power curve of its own for the Planted Aquascape's light (the demo light's
-- scale, as "Demo Day": a 27 W peak, every half hour) and a daily profile painting it: moonlight, the
-- sunrise, a sunny (plant) spectrum, cloudy spectra through the dip (Overcast, then Rainy Day), the sunny
-- one again, the sunset, a moonlit evening. Offered, not switched on - the demo keeps "Demo Day" active.
-- The MPT columns - the light plugin's recalcAll at the start.
BEGIN;

INSERT INTO power_curves (name, description, step_minutes, calc_method, points, process_id)
SELECT 'Siesta', 'Two four-hour plateaus with a three-hour dip between them (4-3-4)', 30, 'smooth',
  (SELECT jsonb_agg(jsonb_build_object('minute', m, 'powerWatts', w) ORDER BY m)
   FROM (VALUES
     (0, 0.3), (30, 0.3), (60, 0.3), (90, 0.3), (120, 0.3), (150, 0.3), (180, 0.3), (210, 0.3),
     (240, 0.3), (270, 0.3), (300, 0.3), (330, 0.3), (360, 0.4), (390, 0.8), (420, 2.0), (450, 4.5),
     (480, 9.0), (510, 16.0), (540, 23.0), (570, 26.0), (600, 27.0), (630, 27.0), (660, 27.0), (690, 27.0),
     (720, 27.0), (750, 25.0), (780, 16.0), (810, 8.0), (840, 5.5), (870, 5.0), (900, 5.0), (930, 5.5),
     (960, 9.0), (990, 18.0), (1020, 25.0), (1050, 27.0), (1080, 27.0), (1110, 27.0), (1140, 27.0),
     (1170, 26.0), (1200, 22.0), (1230, 14.0), (1260, 7.0), (1290, 2.5), (1320, 1.0), (1350, 0.5),
     (1380, 0.4), (1410, 0.3)
   ) AS v(m, w)),
  p.id
FROM processes p
WHERE p.kind = 'aquarium-light-control' AND p.name = 'Planted Aquascape Light'
  AND NOT EXISTS (SELECT 1 FROM power_curves WHERE name = 'Siesta' AND process_id = p.id);

INSERT INTO light_programs (name, description, power_curve_id, periods, calc_method, process_id)
SELECT 'Siesta', 'Sunrise, a bright plant morning, a cloudy siesta, a bright plant afternoon, sunset, moonlight',
  c.id,
  jsonb_build_array(
    jsonb_build_object('start', 0,    'end', 390,  'lightProfileId', moon.id),
    jsonb_build_object('start', 390,  'end', 540,  'lightProfileId', rise.id),
    jsonb_build_object('start', 540,  'end', 780,  'lightProfileId', sun.id),
    jsonb_build_object('start', 780,  'end', 870,  'lightProfileId', overcast.id),
    jsonb_build_object('start', 870,  'end', 960,  'lightProfileId', rain.id),
    jsonb_build_object('start', 960,  'end', 1200, 'lightProfileId', sun.id),
    jsonb_build_object('start', 1200, 'end', 1290, 'lightProfileId', sunset.id),
    jsonb_build_object('start', 1290, 'end', 1440, 'lightProfileId', moon.id)),
  'smooth',
  c.process_id
FROM power_curves c
JOIN light_templates moon ON moon.process_id = c.process_id AND moon.name = 'Moonlight'
JOIN light_templates rise ON rise.process_id = c.process_id AND rise.name = 'Sunrise'
JOIN light_templates sun ON sun.process_id = c.process_id AND sun.name = 'Sunny Day'
JOIN light_templates overcast ON overcast.process_id = c.process_id AND overcast.name = 'Overcast'
JOIN light_templates rain ON rain.process_id = c.process_id AND rain.name = 'Rainy Day'
JOIN light_templates sunset ON sunset.process_id = c.process_id AND sunset.name = 'Sunset'
WHERE c.name = 'Siesta'
  AND NOT EXISTS (SELECT 1 FROM light_programs WHERE name = 'Siesta' AND process_id = c.process_id);

COMMIT;
