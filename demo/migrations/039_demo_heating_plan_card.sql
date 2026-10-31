-- The heating plan's card (iot AGENTS_TO_DO.md 2026-10-29, P2; nexus-edge heating-planner): an avatar of
-- `heatingPlanner.plan` (its summary picture) after the heating systems' cards in the Heating folder; the
-- roles that see a heating see the planner too (view - it has no commands). Only once.
BEGIN;

INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
SELECT f.id, (SELECT coalesce(max(position) + 1, 0) FROM dashboard_cards WHERE parent_id = f.id),
       'avatar', 'Plan', 'blocks', 'heatingPlanner.plan', p.id, 'fit-width', 'summary'
FROM dashboard_cards f, processes p
WHERE f.parent_id IS NULL AND f.type = 'folder' AND f.title = 'Heating'
  AND p.kind = 'heating-planner'
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards c WHERE c.component_key = 'heatingPlanner.plan');

-- a role with a row of any heating-control process - the planner viewed as well
UPDATE roles r SET rights = r.rights || jsonb_build_object('process:' || p.id, '["view"]'::jsonb), updated_at = now()
FROM processes p
WHERE p.kind = 'heating-planner'
  AND NOT r.rights ? ('process:' || p.id)
  AND EXISTS (SELECT 1 FROM processes h WHERE h.kind = 'heating-control' AND r.rights ? ('process:' || h.id));

COMMIT;
