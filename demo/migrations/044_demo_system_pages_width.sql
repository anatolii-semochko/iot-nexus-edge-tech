-- The System folder's pages on the Dashboard (the user, 2026-11-01): they look as on their own pages -
-- no frame, the header as the title, the component edge to edge (nexus-edge `dc-page`). The nodes'
-- list opens on the visible width too (it was shrunk into the height - narrower, centred), as the
-- processes and the logs. Only the cards still at the old default.
BEGIN;

UPDATE dashboard_cards
SET view = 'fit-width', updated_at = now()
WHERE component_key = 'system.nodes' AND view = 'fit-height';

COMMIT;
