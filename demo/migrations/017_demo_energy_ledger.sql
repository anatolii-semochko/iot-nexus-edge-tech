-- The demo's Energy Ledger (iot AGENTS_TO_DO.md 2026-10-20, L1): the
-- energy-ledger process "Energy Ledger" on the energy field, the grid
-- connection and the heating, and its Dashboard card after "Heating".
-- Only once.
BEGIN;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Energy Ledger', (SELECT id FROM process_groups WHERE name = 'Energy'), 'permanent', 'energy-ledger', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object(
    'timeZone', 'Europe/Berlin',
    'fieldProcessId', (SELECT id FROM processes WHERE kind = 'energy-field' ORDER BY id LIMIT 1),
    'gridProcessId', (SELECT id FROM processes WHERE kind = 'energy-grid' ORDER BY id LIMIT 1),
    'heatingProcessIds', COALESCE((SELECT jsonb_agg(id ORDER BY id) FROM processes WHERE kind = 'heating-control'), '[]'::jsonb))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'energy-ledger');

UPDATE dashboard_cards SET position = position + 1
WHERE parent_id IS NULL AND position >= 6
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'energy-ledger')
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE component_key = 'energyLedger.scene');

INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
SELECT NULL, 6, 'component', 'Energy Ledger', 'blocks', 'energyLedger.scene', p.id, 'fit-width', 'auto'
FROM processes p
WHERE p.kind = 'energy-ledger'
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE component_key = 'energyLedger.scene')
ORDER BY p.id
LIMIT 1;

COMMIT;
