-- The shop's third worker (2026-11-26, iot AGENTS_TO_DO.md - the automation waits for a person, step A7): the
-- packer of the QC process takes the dried batches out of the oven (the oven's `unloadProcessId`), checks and
-- packs them, carries the packs to the warehouse, brings the bars to the saw and cuts (the machining's
-- `packerProcessId` - its saw cuts only while he stands at it; QC reads the machining - `machiningProcessId`).
-- Idempotent.
BEGIN;

UPDATE processes
SET config = config || jsonb_build_object(
    'packer', '{}'::jsonb,
    'machiningProcessId', (SELECT id FROM processes WHERE kind = 'machining' ORDER BY id LIMIT 1)),
  updated_at = now()
WHERE kind = 'quality-control'
  AND NOT config ? 'packer'
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'machining');

UPDATE processes
SET config = config || jsonb_build_object('unloadProcessId', (SELECT id FROM processes WHERE kind = 'quality-control' ORDER BY id LIMIT 1)),
  updated_at = now()
WHERE kind = 'drying-oven'
  AND NOT config ? 'unloadProcessId'
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'quality-control');

UPDATE processes
SET config = config || jsonb_build_object('packerProcessId', (SELECT id FROM processes WHERE kind = 'quality-control' ORDER BY id LIMIT 1)),
  updated_at = now()
WHERE kind = 'machining'
  AND NOT config ? 'packerProcessId'
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'quality-control');

COMMIT;
