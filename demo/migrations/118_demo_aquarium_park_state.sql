-- The park's three new aquariums (117) are no new ones: their probes and pumps are calibrated, their consumables set up long
-- ago - each with something of its own coming. The state is a copy of the demo's own aquariums' (the model's and the
-- counters together), the flow is calibrated by the process itself. The clinic's tests stay due - the next service visit's.
-- Before the processes save a state of their own (a second run changes nothing).

BEGIN;

CREATE TEMP TABLE park_state ON COMMIT DROP AS
SELECT t.id AS process_id, s.state, s.t, t.kind, tn.seed_key AS to_key
FROM (VALUES
  ('aquarium-control', 'aquarium-control-01', 'aquarium-control-10'),
  ('aquarium-simulation', 'aquarium-control-01', 'aquarium-control-10'),
  ('aquarium-nutrient-dosing', 'aquarium-nutrient-dosing-01', 'aquarium-nutrient-dosing-10'),
  ('aquarium-control', 'aquarium-control-01', 'aquarium-control-09'),
  ('aquarium-simulation', 'aquarium-control-01', 'aquarium-control-09'),
  ('aquarium-nutrient-dosing', 'aquarium-nutrient-dosing-01', 'aquarium-nutrient-dosing-09')
) AS v(kind, from_key, to_key)
JOIN nodes fn ON fn.seed_key = v.from_key JOIN processes f ON f.node_id = fn.id AND f.kind = v.kind
JOIN aquarium_process_state s ON s.process_id = f.id
JOIN nodes tn ON tn.seed_key = v.to_key JOIN processes t ON t.node_id = tn.id AND t.kind = v.kind;

-- water through the cartridges so far (mesh 3000 l, pleated 4000 l, carbon 6000 l), the lamp's hours (of 9000)
UPDATE park_state p SET state = p.state || jsonb_build_object(
  'curves', '{}'::jsonb, 'calibration', NULL, 'dose', NULL, 'closedSince', NULL, 'lastActionId', NULL,
  'uvLampHours', v.lamp,
  'cartridgeBaselinesL', jsonb_build_array(sim.total - v.mesh, sim.total - v.pleated, sim.total - v.carbon))
FROM (VALUES ('aquarium-control-10', 8880, 1100, 3950, 2400), ('aquarium-control-09', 3200, 2980, 1500, 5100)) AS v(to_key, lamp, mesh, pleated, carbon),
  (SELECT (state->>'freshTotalL')::numeric AS total FROM park_state WHERE kind = 'aquarium-simulation' LIMIT 1) sim
WHERE p.kind = 'aquarium-control' AND p.to_key = v.to_key;
UPDATE park_state SET state = jsonb_set(state, '{bottleMl}', CASE to_key WHEN 'aquarium-control-09' THEN '[90, 1200, 700, 1500, 900]'::jsonb ELSE '[1500, 1700, 1300, 1800, 1650]'::jsonb END)
WHERE kind = 'aquarium-simulation';
-- (a cylinder of its own - its bubbles counted from its start)
UPDATE park_state SET state = state || '{"bubbleCount": 0}'::jsonb WHERE kind = 'aquarium-simulation' AND to_key = 'aquarium-control-10';
UPDATE park_state SET state = state || '{"checks": [null, null, null, null, null], "sinceRefill": [null, null, null, null, null], "queue": [], "running": null, "lastActionId": null, "daily": []}'::jsonb
WHERE kind = 'aquarium-nutrient-dosing';

INSERT INTO aquarium_process_state (process_id, state, t) SELECT process_id, state, t FROM park_state
ON CONFLICT (process_id) DO UPDATE SET state = EXCLUDED.state, t = EXCLUDED.t, saved_at = now();

INSERT INTO aquarium_manual_tests (aquarium_node_id, parameter, value, tested_at, note)
SELECT n.id, v.parameter, v.value, now() - make_interval(days => v.ago), 'service visit'
FROM nodes n CROSS JOIN (VALUES ('KH', 6, 1), ('GH', 9, 1), ('pH', 7.2, 1), ('NO3', 14, 1), ('NO2', 0.02, 1), ('NH4', 0.03, 1), ('PO4', 0.4, 1), ('Fe', 0.08, 1)) AS v(parameter, value, ago)
WHERE n.seed_key IN ('aquarium-control-09', 'aquarium-control-10') AND NOT EXISTS (SELECT 1 FROM aquarium_manual_tests t WHERE t.aquarium_node_id = n.id);
INSERT INTO aquarium_calibrations (aquarium_node_id, probe, calibrated_at, data)
SELECT n.id, v.probe, now() - interval '3 days', '{"by": "service visit", "slope": 1, "offset": 0, "points": []}'::jsonb
FROM nodes n CROSS JOIN (VALUES ('ph'), ('ec'), ('no3'), ('nh4'), ('do')) AS v(probe)
WHERE n.seed_key IN ('aquarium-control-09', 'aquarium-control-10') AND NOT (n.seed_key = 'aquarium-control-09' AND v.probe = 'ph')
  AND NOT EXISTS (SELECT 1 FROM aquarium_calibrations c WHERE c.aquarium_node_id = n.id);

INSERT INTO process_commands (process_id, action)
SELECT p.id, v.action FROM (VALUES
  ('aquarium-control-09', 'aquarium-control', 'calibrateFlow'), ('aquarium-control-10', 'aquarium-control', 'calibrateFlow'),
  ('aquarium-co2-control-10', 'aquarium-co2-control', 'cylinderReplaced')) AS v(seed_key, kind, action)
JOIN nodes n ON n.seed_key = v.seed_key JOIN processes p ON p.node_id = n.id AND p.kind = v.kind;


COMMIT;
