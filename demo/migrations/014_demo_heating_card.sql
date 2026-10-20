-- The heating's scene on the demo's Dashboard (the heatingControl.scene
-- component), right after the Energy card. No card picture of its own yet -
-- 'auto'. The Dashboard's browsing by premises / energy / heating /
-- aquariums comes with the demo's layout (iot AGENTS_TO_DO.md, C6). Only once.
BEGIN;

UPDATE dashboard_cards SET position = position + 1
WHERE parent_id IS NULL AND position >= 5
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'heating-control')
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE component_key = 'heatingControl.scene');

INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
SELECT NULL, 5, 'component', 'Heating', 'blocks', 'heatingControl.scene', p.id, 'fit-width', 'auto'
FROM processes p
WHERE p.kind = 'heating-control'
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE component_key = 'heatingControl.scene')
ORDER BY p.id
LIMIT 1;

COMMIT;
