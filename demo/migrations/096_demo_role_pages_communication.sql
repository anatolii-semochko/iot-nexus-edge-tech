-- The Communication page (2026-12-18 - buses, frames, events, interfaces) took the old Live events page's place
-- (/live-events now opens its Events tab): a role whose own list of pages (roles.pages, migrations 034 / 035 / 045)
-- shows Live events gets Communication too - the guests' administrator, engineer, dispatcher and service
-- technician among them saw the menu entry gone (the user, 2026-12-20). The rights it needs (devices.view) the
-- roles already have. Idempotent; a role whose list has no Live events is left alone.
UPDATE roles
   SET pages = pages || '["communication"]'::jsonb
 WHERE pages IS NOT NULL
   AND pages ? 'live-events'
   AND NOT pages ? 'communication';
