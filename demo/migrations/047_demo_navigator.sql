-- The Dashboard navigator (iot AGENTS_TO_DO.md, long task 14, 2026-11-09): the demo plugin's component
-- (plugins/demo-navigator - a tree with a filter, the zones as strips, a map of the storeys) under the
-- root's cards, for every role: a role with its own list of cards gets it added (it shows only the
-- cards the person sees anyway). Once - a card already there (made by hand) is kept.
BEGIN;

INSERT INTO dashboard_cards (parent_id, position, type, title, component_key, view, preview)
SELECT NULL, coalesce((SELECT max(position) + 1 FROM dashboard_cards WHERE parent_id IS NULL), 0),
       'component', 'Navigator', 'demo.navigator', 'fit-height', 'auto'
WHERE NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE component_key = 'demo.navigator');

UPDATE roles r
SET dashboard = r.dashboard || jsonb_build_array(c.id), updated_at = now()
FROM dashboard_cards c
WHERE c.component_key = 'demo.navigator'
  AND r.dashboard IS NOT NULL
  AND NOT r.dashboard @> jsonb_build_array(c.id);

COMMIT;
