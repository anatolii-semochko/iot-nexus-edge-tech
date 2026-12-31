-- The Dashboard navigator finds the map's buildings, storeys and rooms by the cards' ids, not by their titles (the
-- user, 2026-12-31: the house renamed on the public demo lost its tab). The ids differ per installation, so they are
-- read here once, by the titles of this moment, into the navigator card's own parameters: params.places =
-- { place: card id } (plugins/demo-navigator/ui/maps.js names the places; a room's place is the render's name of it).
-- After this a card is renamed or moved freely. Idempotent: a place already set is kept.
WITH RECURSIVE tree AS (
  SELECT id, title, ARRAY[title] AS path FROM dashboard_cards WHERE parent_id IS NULL AND title = 'Premises'
  UNION ALL
  SELECT c.id, c.title, t.path || c.title FROM dashboard_cards c JOIN tree t ON c.parent_id = t.id WHERE c.type = 'folder'
), named (place, path) AS (VALUES
  ('house', ARRAY['Premises', 'Residential Building']),
  ('house-ground', ARRAY['Premises', 'Residential Building', 'Ground floor']),
  ('house-upper', ARRAY['Premises', 'Residential Building', 'Upper floor']),
  ('office', ARRAY['Premises', 'Office building']),
  ('office-1', ARRAY['Premises', 'Office building', 'Floor 1']),
  ('office-2', ARRAY['Premises', 'Office building', 'Floor 2']),
  ('office-3', ARRAY['Premises', 'Office building', 'Floor 3']),
  ('workshop', ARRAY['Premises', 'Workshop']),
  ('hangar', ARRAY['Premises', 'Hangar'])
), places AS (
  SELECT n.place, t.id FROM named n JOIN tree t ON t.path = n.path
  UNION ALL
  -- the rooms: one level under a storey
  SELECT t.title, t.id FROM tree t
   WHERE cardinality(t.path) = 4 AND t.path[2] IN ('Residential Building', 'Office building')
)
UPDATE dashboard_cards
   SET params = jsonb_set(params, '{places}',
                          (SELECT coalesce(jsonb_object_agg(place, id), '{}'::jsonb) FROM places) || coalesce(params -> 'places', '{}'::jsonb)),
       updated_at = now()
 WHERE component_key = 'demo.navigator';
