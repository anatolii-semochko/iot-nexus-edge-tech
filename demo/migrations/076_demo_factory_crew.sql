-- The anodizing line's worker (2026-11-26, iot AGENTS_TO_DO.md - the automation waits for a person, step A5): the
-- line is manned - its worker loads a bar once a bar's parts wait in the CNC's tray (`trayProcessId` - the
-- machining's metrics) and takes the finished ones off into the oven (`ovenProcessId` - room in it); the trays
-- wait for him. Idempotent.
BEGIN;

UPDATE processes
SET config = jsonb_set(config, '{line,manned}', 'true'::jsonb, true) || jsonb_build_object(
    'trayProcessId', (SELECT id FROM processes WHERE kind = 'machining' ORDER BY id LIMIT 1),
    'ovenProcessId', (SELECT id FROM processes WHERE kind = 'drying-oven' ORDER BY id LIMIT 1)),
  updated_at = now()
WHERE kind = 'anodizing-line'
  AND NOT config ? 'trayProcessId'
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'machining')
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'drying-oven');

COMMIT;
