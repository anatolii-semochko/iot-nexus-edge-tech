-- The Energy Field's scene on the demo's Dashboard (the energyField.scene
-- component, its "summary" card picture), after the main light. The
-- Dashboard's browsing by premises / energy / heating / aquariums comes with
-- the demo's layout (iot AGENTS_TO_DO.md 2026-10-19, C6). Only once.
BEGIN;

UPDATE dashboard_cards SET position = position + 1
WHERE parent_id IS NULL AND position >= 4
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'energy-field')
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE component_key = 'energyField.scene');

INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
SELECT NULL, 4, 'component', 'Energy', 'blocks', 'energyField.scene', p.id, 'fit-width', 'summary'
FROM processes p
WHERE p.kind = 'energy-field'
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE component_key = 'energyField.scene')
ORDER BY p.id
LIMIT 1;

COMMIT;
