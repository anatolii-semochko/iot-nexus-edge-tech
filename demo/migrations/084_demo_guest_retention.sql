-- The guests' AI conversations kept 12 months (2026-12-01, iot AGENTS_TO_DO.md - the user: the guests' questions
-- are kept, not deleted; the privacy notice names the period): Users -> Guest "kept" 365 days, the same as the
-- guests' visits (the core's GUEST_VISITS_RETENTION_DAYS). The other guest settings kept. Idempotent.
BEGIN;

INSERT INTO system_settings (key, value)
VALUES ('guest', '{"retentionDays": 365}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = system_settings.value || '{"retentionDays": 365}'::jsonb, updated_at = now();

COMMIT;
