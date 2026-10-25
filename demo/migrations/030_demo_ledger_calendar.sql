-- The demo's operational days' notes (iot AGENTS_TO_DO.md 2026-10-25, stage B): the site is in Kassel -
-- the public holidays of Germany, Hesse, written as the Energy Ledger's notes two weeks ahead (the plan
-- takes a holiday's consumption as a day off's). Only where not set.
BEGIN;

UPDATE processes
SET config = config || jsonb_build_object('calendar', jsonb_build_object('country', 'DE', 'region', 'HE', 'aheadDays', 14))
WHERE kind = 'energy-ledger' AND NOT config ? 'calendar';

COMMIT;
