-- The demo's Dashboard as a tree (iot AGENTS_TO_DO.md 2026-10-19 / 21, C6):
-- by subject - Energy (the scene, the ledger, the weather), Heating,
-- Aquariums - and by place - Premises: the office building (its light, its
-- heating, the three aquariums - the lobby, the meeting room, the break
-- room), the hangar (its heating), the field (the energy, the weather); a
-- unit is reached either way (a card per place - the same process). System
-- keeps the engineer's views and gets the resource monitor. Only once,
-- while the root is still the flat list.
DO $$
DECLARE
  energy int; heating int; aquariums int; premises int; office int; hangar int; field int; sys int;
BEGIN
  IF EXISTS (SELECT 1 FROM dashboard_cards WHERE parent_id IS NULL AND type = 'folder' AND title = 'Premises') THEN
    RETURN;
  END IF;
  sys := (SELECT id FROM dashboard_cards WHERE parent_id IS NULL AND type = 'folder' AND title = 'System' LIMIT 1);

  INSERT INTO dashboard_cards (parent_id, position, type, title, icon, layout) VALUES (NULL, 0, 'folder', 'Energy', 'cilBolt', 'blocks') RETURNING id INTO energy;
  INSERT INTO dashboard_cards (parent_id, position, type, title, icon, layout) VALUES (NULL, 1, 'folder', 'Heating', 'cilFire', 'blocks') RETURNING id INTO heating;
  INSERT INTO dashboard_cards (parent_id, position, type, title, icon, layout) VALUES (NULL, 2, 'folder', 'Aquariums', 'cilDrop', 'blocks') RETURNING id INTO aquariums;
  INSERT INTO dashboard_cards (parent_id, position, type, title, icon, layout) VALUES (NULL, 3, 'folder', 'Premises', 'cilLocationPin', 'list') RETURNING id INTO premises;
  INSERT INTO dashboard_cards (parent_id, position, type, title, icon, layout) VALUES (premises, 0, 'folder', 'Office building', 'cilBuilding', 'blocks') RETURNING id INTO office;
  INSERT INTO dashboard_cards (parent_id, position, type, title, icon, layout) VALUES (premises, 1, 'folder', 'Hangar', 'cilFactory', 'blocks') RETURNING id INTO hangar;
  INSERT INTO dashboard_cards (parent_id, position, type, title, icon, layout) VALUES (premises, 2, 'folder', 'Field', 'cilSun', 'blocks') RETURNING id INTO field;

  -- the subjects: the existing cards move in
  UPDATE dashboard_cards SET parent_id = energy, position = 0 WHERE parent_id IS NULL AND component_key = 'energyField.scene';
  UPDATE dashboard_cards SET parent_id = energy, position = 1 WHERE parent_id IS NULL AND component_key = 'energyLedger.scene';
  UPDATE dashboard_cards SET parent_id = energy, position = 2 WHERE parent_id IS NULL AND component_key = 'weatherControl.panel';
  UPDATE dashboard_cards SET parent_id = heating, position = 0 WHERE parent_id IS NULL AND component_key = 'heatingControl.scene';
  UPDATE dashboard_cards c SET parent_id = aquariums, position = x.n - 1
  FROM (SELECT id, row_number() OVER (ORDER BY position) AS n FROM dashboard_cards WHERE parent_id IS NULL AND component_key = 'aquarium.dashboard') x
  WHERE c.id = x.id;
  UPDATE dashboard_cards SET parent_id = sys, position = 3 WHERE parent_id IS NULL AND component_key = 'resourceMonitor.panel' AND sys IS NOT NULL;

  -- the places: the same processes' cards again
  INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
  SELECT office, 0, 'component', title, layout, component_key, process_id, view, preview FROM dashboard_cards WHERE parent_id IS NULL AND component_key = 'light.control';
  INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
  SELECT office, 1, 'component', 'Heating', layout, component_key, process_id, view, preview FROM dashboard_cards WHERE parent_id = heating AND component_key = 'heatingControl.scene';
  INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
  SELECT office, 1 + position + 1, 'component', title, layout, component_key, process_id, view, preview FROM dashboard_cards WHERE parent_id = aquariums;
  INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
  SELECT hangar, 0, 'component', 'Heating', layout, component_key, process_id, view, preview FROM dashboard_cards WHERE parent_id = heating AND component_key = 'heatingControl.scene';
  INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview)
  SELECT field, position, 'component', title, layout, component_key, process_id, view, preview FROM dashboard_cards WHERE parent_id = energy AND component_key IN ('energyField.scene', 'weatherControl.panel');
  -- the main light lives in the office building only
  DELETE FROM dashboard_cards WHERE parent_id IS NULL AND component_key = 'light.control';

  UPDATE dashboard_cards SET position = 4 WHERE id = sys;
END $$;
