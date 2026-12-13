-- The energy's and the heating's overviews without their titles (iot AGENTS_TO_DO.md 2026-10-30): the
-- component cards' frame `title` off (nexus-edge dashboardCards - unset, the title shows). Only where the
-- frame doesn't say yet.
BEGIN;

UPDATE dashboard_cards
SET frame = coalesce(frame, '{"top": false, "middle": false, "bottom": false, "fill": false}'::jsonb) || '{"title": false}'::jsonb,
    updated_at = now()
WHERE type = 'component'
  AND component_key IN ('energyField.overview', 'heatingControl.overview')
  AND (frame IS NULL OR NOT frame ? 'title');

COMMIT;
