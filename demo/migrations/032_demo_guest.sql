-- The demo's visitors - the core's guest (iot AGENTS_TO_DO.md 2026-10-27, G4; nexus-edge migration 094
-- made it from the former demo account, off): switched on - a visitor without an account opens the
-- demo as the guest (read only - the guest role; the units as if real - no simulation.view), signs in
-- from the menu. The assistant for visitors: 50 000 tokens a day for all of them (the guest account's
-- limit); their conversations public (every visitor reads all, continues their own), kept a day, the
-- off-topic ones dropped. The former showcase conversations are the shared ones (migration 094).
BEGIN;

UPDATE users SET active = true, ai_daily_tokens = 50000 WHERE username = 'guest';

INSERT INTO system_settings (key, value)
VALUES ('guest', '{"conversations": "public", "retentionDays": 1, "relevantOnly": true}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();

COMMIT;
