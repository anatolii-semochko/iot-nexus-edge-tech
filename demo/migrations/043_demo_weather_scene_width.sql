-- The weather's Dashboard scene (nexus-edge weather-control, 2026-10-30) is a page to scroll, as the
-- energy's and the heating's: its cards open on the visible width, not shrunk into the height. Only the
-- cards still at the old default.
BEGIN;

UPDATE dashboard_cards
SET view = 'fit-width', updated_at = now()
WHERE component_key = 'weatherControl.panel' AND view = 'fit-height';

COMMIT;
