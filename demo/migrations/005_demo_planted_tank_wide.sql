-- The Planted Tank card opens fit-width - the light's day chart across the
-- page above the scene (the site's hero frame, nexus-edge-tech
-- scripts/screens.json "aquarium-panel"). Only while it still has the
-- view 004 gave it.
UPDATE dashboard_cards
SET view = 'fit-width'
WHERE parent_id IS NULL AND title = 'Planted Tank'
  AND component_key = 'aquarium.dashboard' AND view = 'fit-height';
