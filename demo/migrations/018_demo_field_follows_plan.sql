-- The demo's energy field in Auto follows the Energy Ledger's plan (iot
-- AGENTS_TO_DO.md 2026-10-21, L2): the field's ledgerProcessId; the
-- ledger's plan settings stay its defaults (hourly, on new day-ahead prices,
-- a 10 % SoC drift; the wear 3 ct/kWh). Only where not set.
UPDATE processes
SET config = config || jsonb_build_object('ledgerProcessId', (SELECT id FROM processes WHERE kind = 'energy-ledger' ORDER BY id LIMIT 1))
WHERE kind = 'energy-field' AND NOT config ? 'ledgerProcessId'
  AND EXISTS (SELECT 1 FROM processes WHERE kind = 'energy-ledger');
