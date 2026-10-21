-- The demo's Energy Ledger L3 (iot AGENTS_TO_DO.md 2026-10-21): the plan's
-- strategy "least cost" with the selection "propose" (a cheaper one for the
-- new day-ahead prices goes to the ledger's AI instance - its Config level,
-- Confirm by default, makes it a card to accept), the peak limit 170 kW for
-- the peak-shaving comparison; the heating follows the ledger's signal
-- (SG-Ready). Only where not set.
BEGIN;

UPDATE processes
SET config = config || jsonb_build_object('strategy', jsonb_build_object('key', 'cost', 'selection', 'propose', 'peakLimitKw', 170))
WHERE kind = 'energy-ledger' AND NOT config ? 'strategy';

UPDATE processes
SET config = config || jsonb_build_object('ledgerProcessId', (SELECT id FROM processes WHERE kind = 'energy-ledger' ORDER BY id LIMIT 1))
WHERE kind = 'heating-control' AND NOT config ? 'ledgerProcessId'
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'energy-ledger');

COMMIT;
