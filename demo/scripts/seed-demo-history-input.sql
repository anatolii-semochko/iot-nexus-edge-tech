-- The input of scripts/seed-demo-history.ts (one JSON line): the aquariums' processes and their simulations'
-- state, the service visits' process, the earlier seed's marker, and each aquarium series' day as recorded -
-- a 15-minute grid over its recorded samples (the last value at each point - a value logged on change holds
-- until the next one), averaged by the time of day (the zone of the service visits), with the spread, the
-- values of a series of few values and how much the days differ.
WITH tz AS (
  SELECT coalesce((SELECT config->>'timeZone' FROM processes WHERE kind = 'demo-maintenance' ORDER BY id LIMIT 1), 'Europe/Berlin') AS zone
),
aq AS (
  SELECT s.id, s.process_id, s.value_key, s.mode FROM series s JOIN processes p ON p.id = s.process_id AND p.kind = 'aquarium-control'
),
span AS (
  SELECT x.series_id, min(x.t) AS t0, max(x.t) AS t1, count(*) AS n FROM samples x JOIN aq ON aq.id = x.series_id GROUP BY 1
),
grid AS (
  SELECT sp.series_id, g.t,
    (SELECT x.v FROM samples x WHERE x.series_id = sp.series_id AND x.t <= g.t ORDER BY x.t DESC LIMIT 1) AS v
  FROM span sp
  CROSS JOIN LATERAL generate_series(date_trunc('hour', sp.t0) + interval '1 hour', sp.t1, interval '15 minutes') AS g(t)
),
local AS (
  SELECT g.series_id, g.v, (g.t AT TIME ZONE (SELECT zone FROM tz))::date AS day,
    (extract(hour FROM g.t AT TIME ZONE (SELECT zone FROM tz)) * 4 + floor(extract(minute FROM g.t AT TIME ZONE (SELECT zone FROM tz)) / 15))::int AS bin
  FROM grid g WHERE g.v IS NOT NULL
),
few AS (
  SELECT series_id FROM local GROUP BY 1 HAVING count(DISTINCT v) <= 4
),
bins AS (
  SELECT l.series_id, l.bin, avg(l.v) AS avg, coalesce(stddev_pop(l.v), 0) AS sd, count(*) AS n,
    CASE WHEN l.series_id IN (SELECT series_id FROM few) THEN
      (SELECT json_object_agg(v, c) FROM (SELECT l2.v::text AS v, count(*) AS c FROM local l2 WHERE l2.series_id = l.series_id AND l2.bin = l.bin GROUP BY 1) h)
    END AS values
  FROM local l GROUP BY 1, 2
),
days AS (
  SELECT series_id, coalesce(stddev_pop(dm), 0) AS sd FROM (SELECT series_id, day, avg(v) AS dm FROM local GROUP BY 1, 2) d GROUP BY 1
)
SELECT json_build_object(
  'timeZone', (SELECT zone FROM tz),
  'maintenance', (SELECT json_build_object('id', id, 'config', config, 'actsAs', acts_as_user_id) FROM processes WHERE kind = 'demo-maintenance' ORDER BY id LIMIT 1),
  'marker', (SELECT value FROM system_settings WHERE key = 'demo.history'),
  'controls', (SELECT coalesce(json_agg(json_build_object('id', id, 'name', name, 'nodeId', node_id, 'config', config) ORDER BY id), '[]') FROM processes WHERE kind = 'aquarium-control'),
  'dosing', (SELECT coalesce(json_agg(json_build_object('id', d.id, 'nodeId', coalesce(n.parent_id, d.node_id), 'config', d.config)), '[]')
             FROM processes d JOIN nodes n ON n.id = d.node_id WHERE d.kind = 'aquarium-nutrient-dosing'),
  'sims', (SELECT coalesce(json_agg(json_build_object('id', p.id, 'nodeId', p.node_id, 'state', st.state)), '[]')
           FROM processes p LEFT JOIN aquarium_process_state st ON st.process_id = p.id WHERE p.kind = 'aquarium-simulation'),
  'firstSample', (SELECT min(t0) FROM span),
  'series', (SELECT coalesce(json_agg(json_build_object(
      'id', aq.id, 'processId', aq.process_id, 'key', aq.value_key, 'mode', aq.mode, 'n', sp.n,
      'first', (SELECT x.v FROM samples x WHERE x.series_id = aq.id ORDER BY x.t LIMIT 1),
      'min', (SELECT min(v) FROM local WHERE series_id = aq.id), 'max', (SELECT max(v) FROM local WHERE series_id = aq.id),
      'daySd', (SELECT sd FROM days WHERE series_id = aq.id),
      'bins', (SELECT json_agg(json_build_object('bin', b.bin, 'avg', b.avg, 'sd', b.sd, 'n', b.n, 'values', b.values) ORDER BY b.bin) FROM bins b WHERE b.series_id = aq.id)
    )), '[]') FROM aq JOIN span sp ON sp.series_id = aq.id)
);
