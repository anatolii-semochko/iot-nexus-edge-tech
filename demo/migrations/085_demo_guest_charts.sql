-- The guests' charts (2026-12-01, iot AGENTS_TO_DO.md - the zones' popups showed empty charts to a guest: 403 on
-- /series/data, the default guest role "Guest - Visitor" and the tenant's had no history reading): their rights
-- get the logs' view, as the other guest roles have - the history of what they already see (each role's own
-- processes and nodes); their pages stay the Dashboard (and the AI Assistant) - no Logs page. Idempotent.
BEGIN;

UPDATE roles
SET rights = rights || '{"section:logs": ["view"]}'::jsonb,
  updated_at = now()
WHERE key IN ('guest-visitor', 'guest-tenant')
  AND NOT (rights ? 'section:logs' AND rights->'section:logs' @> '["view"]'::jsonb);

COMMIT;
