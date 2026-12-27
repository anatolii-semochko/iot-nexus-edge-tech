-- The discus tank warm (the user, 2026-12-27): discus live at 28-30 C, the
-- default 25 C is a community tank's. The heater holds 29 C (on below 28.8,
-- off above 29.2; ~100 W of its 300 W on average), the temperature's zones
-- moved with it (the default warning starts at 28). The simulated water
-- starts there too - else it warms up for half a day with the "outside the
-- normal range" messages.
BEGIN;

UPDATE processes
SET config = config || jsonb_build_object(
      'heater', COALESCE(config->'heater', '{}'::jsonb) || '{"onBelow": 28.8, "offAbove": 29.2}'::jsonb,
      'gauges', COALESCE(config->'gauges', '{}'::jsonb) || jsonb_build_object('temp.main',
        COALESCE(config->'gauges'->'temp.main', '{}'::jsonb)
        || '{"limits": {"errLow": 26, "warnLow": 27.5, "warnHigh": 30.5, "errHigh": 32}}'::jsonb)),
    updated_at = now()
WHERE name = 'Discus Tank Control' AND kind = 'aquarium-control';

UPDATE aquarium_process_state s
SET state = s.state || '{"waterTemp": 29}'::jsonb
FROM processes p
WHERE p.id = s.process_id AND p.name = 'Discus Tank Simulation' AND p.kind = 'aquarium-simulation';

COMMIT;
