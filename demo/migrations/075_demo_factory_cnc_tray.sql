-- The CNC room's finished parts' tray (2026-11-24, iot AGENTS_TO_DO.md - the factory's visualization): the
-- machining process counts it - the parts made in, each bar the anodizing line loads takes its parts out - so it
-- reads the line's metrics (`lineProcessId`). Idempotent.
BEGIN;

UPDATE processes
SET config = config || jsonb_build_object(
    'lineProcessId', (SELECT id FROM processes WHERE kind = 'anodizing-line' ORDER BY id LIMIT 1)),
  updated_at = now()
WHERE kind = 'machining'
  AND NOT config ? 'lineProcessId'
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'anodizing-line');

COMMIT;
