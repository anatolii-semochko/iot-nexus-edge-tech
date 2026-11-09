-- The light's seasons in the demo (iot AGENTS_TO_DO.md, long task 16, 2026-11-09 - the article on the light's
-- templates): until now the Week / Month / Year levels held only "Default". Examples that tell why the
-- levels exist, for the Planted Aquascape's light - offered, not switched on ("Demo Day" stays active):
-- - two day curves at the demo light's scale (a 27 W peak, every half hour): "Winter Day" - a short day,
--   08:30-17:30 at full power, an hour's ramp each side (shorter, and it couldn't give the demo's
--   1800 Wh/day without clipping - the system flags that); "Summer Day" - a long one, 08:00-20:00, ninety
--   minutes' ramps - and their daily profiles (moonlight, sunrise, a sunny day, sunset, moonlight);
-- - a week "Work week & weekend": Siesta (migration 048) on the working days - the tank rests while nobody
--   watches - and the whole Demo Day at the weekend;
-- - a month "Algae break": the work week for three weeks, then ten days of Siesta;
-- - a year "Seasons": winter's short day, the month's rhythm in spring and autumn, summer's long day.
-- The day's energy (Wh/day) stays the owner's target the year round - a season changes the shape, not the dose.
BEGIN;

INSERT INTO power_curves (name, description, step_minutes, calc_method, points, process_id)
SELECT v.name, v.description, 30, 'smooth',
  (SELECT jsonb_agg(jsonb_build_object('minute', m,
            'powerWatts', round((0.3 + 26.7
              * least(1, greatest(0, (m - v.on_min) / v.ramp::numeric))
              * least(1, greatest(0, (v.off_min - m) / v.ramp::numeric)))::numeric, 2)) ORDER BY m)
   FROM generate_series(0, 1410, 30) AS m),
  p.id
FROM processes p,
  (VALUES
    ('Winter Day', 'A short winter day: 08:30-17:30 at full power, an hour''s ramp each side', 450, 1110, 60),
    ('Summer Day', 'A long summer day: 08:00-20:00 at full power, ninety minutes'' ramps', 390, 1290, 90)
  ) AS v(name, description, on_min, off_min, ramp)
WHERE p.kind = 'aquarium-light-control' AND p.name = 'Planted Aquascape Light'
  AND NOT EXISTS (SELECT 1 FROM power_curves c WHERE c.name = v.name AND c.process_id = p.id);

INSERT INTO light_programs (name, description, power_curve_id, periods, calc_method, process_id)
SELECT c.name, v.description, c.id,
  jsonb_build_array(
    jsonb_build_object('start', 0,         'end', v.rise,    'lightProfileId', moon.id),
    jsonb_build_object('start', v.rise,    'end', v.day,     'lightProfileId', rise.id),
    jsonb_build_object('start', v.day,     'end', v.dusk,    'lightProfileId', sun.id),
    jsonb_build_object('start', v.dusk,    'end', v.night,   'lightProfileId', sunset.id),
    jsonb_build_object('start', v.night,   'end', 1440,      'lightProfileId', moon.id)),
  'smooth', c.process_id
FROM power_curves c
JOIN (VALUES
    ('Winter Day', 'Winter: moonlight, a late sunrise, a short sunny day, an early sunset', 420, 540, 1020, 1140),
    ('Summer Day', 'Summer: moonlight, an early sunrise, a long sunny day, a late sunset', 330, 480, 1200, 1320)
  ) AS v(name, description, rise, day, dusk, night) ON v.name = c.name
JOIN light_templates moon ON moon.process_id = c.process_id AND moon.name = 'Moonlight'
JOIN light_templates rise ON rise.process_id = c.process_id AND rise.name = 'Sunrise'
JOIN light_templates sun ON sun.process_id = c.process_id AND sun.name = 'Sunny Day'
JOIN light_templates sunset ON sunset.process_id = c.process_id AND sunset.name = 'Sunset'
WHERE NOT EXISTS (SELECT 1 FROM light_programs l WHERE l.name = c.name AND l.process_id = c.process_id);

INSERT INTO weekly_profiles (name, description, periods, calc_method, process_id)
SELECT 'Work week & weekend', 'Siesta on the working days, the whole Demo Day at the weekend',
  (SELECT jsonb_agg(jsonb_build_object('weekday', d,
            'dailyProfileId', CASE WHEN d IN ('saturday', 'sunday') THEN demo.id ELSE siesta.id END) ORDER BY n)
   FROM unnest(ARRAY['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']) WITH ORDINALITY AS w(d, n)),
  'smooth', siesta.process_id
FROM light_programs siesta
JOIN light_programs demo ON demo.process_id = siesta.process_id AND demo.name = 'Demo Day'
WHERE siesta.name = 'Siesta'
  AND NOT EXISTS (SELECT 1 FROM weekly_profiles w WHERE w.name = 'Work week & weekend' AND w.process_id = siesta.process_id);

INSERT INTO monthly_profiles (name, description, periods, calc_method, process_id)
SELECT 'Algae break', 'The work week for three weeks, then ten days of Siesta',
  jsonb_build_array(
    jsonb_build_object('type', 'weeklyProfile', 'startDay', 1, 'templateId', week.id),
    jsonb_build_object('type', 'dailyProfile', 'startDay', 22, 'templateId', siesta.id)),
  'smooth', week.process_id
FROM weekly_profiles week
JOIN light_programs siesta ON siesta.process_id = week.process_id AND siesta.name = 'Siesta'
WHERE week.name = 'Work week & weekend'
  AND NOT EXISTS (SELECT 1 FROM monthly_profiles m WHERE m.name = 'Algae break' AND m.process_id = week.process_id);

INSERT INTO yearly_profiles (name, description, periods, calc_method, process_id)
SELECT 'Seasons', 'Winter''s short day, the month''s rhythm in spring and autumn, summer''s long day',
  jsonb_build_array(
    jsonb_build_object('type', 'dailyProfile', 'startDay', 1, 'startMonth', 1, 'templateId', winter.id),
    jsonb_build_object('type', 'monthlyProfile', 'startDay', 1, 'startMonth', 3, 'templateId', month.id),
    jsonb_build_object('type', 'dailyProfile', 'startDay', 1, 'startMonth', 6, 'templateId', summer.id),
    jsonb_build_object('type', 'monthlyProfile', 'startDay', 1, 'startMonth', 9, 'templateId', month.id),
    jsonb_build_object('type', 'dailyProfile', 'startDay', 1, 'startMonth', 12, 'templateId', winter.id)),
  'smooth', month.process_id
FROM monthly_profiles month
JOIN light_programs winter ON winter.process_id = month.process_id AND winter.name = 'Winter Day'
JOIN light_programs summer ON summer.process_id = month.process_id AND summer.name = 'Summer Day'
WHERE month.name = 'Algae break'
  AND NOT EXISTS (SELECT 1 FROM yearly_profiles y WHERE y.name = 'Seasons' AND y.process_id = month.process_id);

COMMIT;
