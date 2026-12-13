-- The demo's Dashboard (the aquarium project seeds no cards - a person
-- arranges their own): the three aquariums, the main light, the weather,
-- the resource monitor, and a System folder (processes, nodes, logs).
-- Processes by name, never by id; only on an empty Dashboard.
BEGIN;

CREATE TEMP TABLE demo_cards (position int, type text, title text, icon text, layout text,
                              component_key text, process_name text, view text) ON COMMIT DROP;
INSERT INTO demo_cards VALUES
  (0, 'component', 'Planted Tank',     NULL,          'blocks', 'aquarium.dashboard',    'Planted Tank Control',   'fit-height'),
  (1, 'component', 'Community Tank',   NULL,          'blocks', 'aquarium.dashboard',    'Community Tank Control', 'fit-height'),
  (2, 'component', 'Betta Bowl',       NULL,          'blocks', 'aquarium.dashboard',    'Betta Bowl Control',     'fit-height'),
  (3, 'component', 'Main light',       NULL,          'blocks', 'light.control',         'Aquarium Light Control', 'fit-width'),
  (4, 'component', 'Weather',          NULL,          'blocks', 'weatherControl.panel',  'Weather Node',           'fit-height'),
  (5, 'component', 'Resource Monitor', NULL,          'blocks', 'resourceMonitor.panel', 'Resource Monitor',       'fit-height'),
  (6, 'folder',    'System',           'cilSettings', 'list',   NULL,                    NULL,                     'fit-height');

INSERT INTO dashboard_cards (parent_id, position, type, title, icon, layout, component_key, process_id, view)
SELECT NULL, c.position, c.type, c.title, c.icon, c.layout, c.component_key, p.id, c.view
FROM demo_cards c
LEFT JOIN processes p ON p.name = c.process_name
WHERE NOT EXISTS (SELECT 1 FROM dashboard_cards)
  AND (c.process_name IS NULL OR p.id IS NOT NULL)
ORDER BY c.position;

INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, view)
SELECT f.id, s.position, 'component', s.title, 'blocks', s.component_key, 'fit-height'
FROM dashboard_cards f,
  (VALUES (0, 'processes', 'system.processes'), (1, 'nodes', 'system.nodes'), (2, 'logs', 'system.logs'))
    AS s (position, title, component_key)
WHERE f.parent_id IS NULL AND f.type = 'folder' AND f.title = 'System'
  AND NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE parent_id = f.id);

COMMIT;
