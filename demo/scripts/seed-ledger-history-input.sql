-- The input of seed-ledger-history.ts (the Makefile's seed-ledger-history): the ledger, its field and grid
-- processes' configs, the days already recorded (never touched), the seeded ones (replaced with RESEED=1),
-- the recorded days' cost accounts, the recorded (not seeded) days' samples -
-- the demo's own shapes of the prices and the consumption.
WITH l AS (SELECT id, config FROM processes WHERE kind = 'energy-ledger' ORDER BY id LIMIT 1)
SELECT json_build_object(
  'ledger', (SELECT json_build_object('id', id, 'config', config) FROM l),
  'field', (SELECT json_build_object('config', config) FROM processes WHERE id = ((SELECT config FROM l)->>'fieldProcessId')::int),
  'grid', (SELECT json_build_object('config', config) FROM processes WHERE id = ((SELECT config FROM l)->>'gridProcessId')::int),
  'days', COALESCE((SELECT json_agg(to_char(day, 'YYYY-MM-DD')) FROM ledger_days WHERE process_id = (SELECT id FROM l) AND NOT data ? 'seeded'), '[]'::json),
  'seededDays', COALESCE((SELECT json_agg(to_char(day, 'YYYY-MM-DD')) FROM ledger_days WHERE process_id = (SELECT id FROM l) AND data ? 'seeded'), '[]'::json),
  -- the recorded days' cost accounts - the seeded days' who-used-what scaled from them
  'accountDays', COALESCE((SELECT json_agg(json_build_object('day', to_char(day, 'YYYY-MM-DD'), 'accounts', data->'accounts', 'loadKwh', data->'loadKwh', 'deliveredHeatKwh', data->'deliveredHeatKwh', 'allBoughtEur', data->'allBoughtEur'))
     FROM ledger_days WHERE process_id = (SELECT id FROM l) AND NOT data ? 'seeded' AND data ? 'accounts' AND final), '[]'::json),
  'samples', COALESCE((SELECT json_agg(s.data) FROM ledger_samples s
     WHERE s.process_id = (SELECT id FROM l)
       AND s.t >= (SELECT min(day) FROM ledger_days d WHERE d.process_id = (SELECT id FROM l) AND NOT d.data ? 'seeded')), '[]'::json)
);
