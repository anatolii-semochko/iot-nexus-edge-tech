-- The Dashboard's three kinds of card (nexus-edge migration 1690000000100, iot AGENTS_TO_DO.md 2026-10-29):
-- - the demo's earlier seeds (004 ... 025) insert the block cards as 'component' - written before the kinds,
--   they are avatars; on a new database those rows come in after the core's conversion - converted here
--   (on the running demo the core did it already - nothing left to convert);
-- - the overviews - components at the full width under the folders' blocks: Energy - the field's (the
--   generation and the grid, the Ledger, the batteries and the consumption), Heating - every system's
--   together (a system component, no process).
BEGIN;

UPDATE dashboard_cards SET type = 'avatar' WHERE type = 'component';

INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
SELECT f.id, (SELECT coalesce(max(position) + 1, 0) FROM dashboard_cards WHERE parent_id = f.id),
       'component', 'Overview', 'blocks', 'energyField.overview', p.id, 'fit-width', 'auto'
FROM dashboard_cards f, processes p
WHERE f.parent_id IS NULL AND f.type = 'folder' AND f.title = 'Energy'
  AND p.node_id IS NULL AND p.name = 'Energy Field'
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards c WHERE c.parent_id = f.id AND c.component_key = 'energyField.overview');

INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
SELECT f.id, (SELECT coalesce(max(position) + 1, 0) FROM dashboard_cards WHERE parent_id = f.id),
       'component', 'Overview', 'blocks', 'heatingControl.overview', NULL, 'fit-width', 'auto'
FROM dashboard_cards f
WHERE f.parent_id IS NULL AND f.type = 'folder' AND f.title = 'Heating'
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards c WHERE c.parent_id = f.id AND c.component_key = 'heatingControl.overview');

COMMIT;
