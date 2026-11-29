-- The demo's factory round the clock (2026-11-29, iot AGENTS_TO_DO.md - the user: visitors come at any hour and
-- found the shop standing, its people too): three shifts, seven days - the shift of the machining, the utilities and
-- the chemistry and wastewater 0-24 every day (the line, the oven and QC have no shift of their own - they follow the
-- work). With no shift start any more the bar stock comes every `deliveryEveryMin` (each material under its minimum
-- gets its lot). Only the demo's first shift (weekdays 6-22) is replaced - a shift set by hand stays. Idempotent.
BEGIN;

UPDATE processes
SET config = config || jsonb_build_object(
    'shift', jsonb_build_object('fromH', 0, 'toH', 24, 'days', jsonb_build_array(0, 1, 2, 3, 4, 5, 6))),
  updated_at = now()
WHERE kind IN ('machining', 'shop-utilities', 'chem-wastewater')
  AND config->'shift' = jsonb_build_object('fromH', 6, 'toH', 22, 'days', jsonb_build_array(1, 2, 3, 4, 5));

UPDATE processes
SET config = config || jsonb_build_object('deliveryEveryMin', 120),
  updated_at = now()
WHERE kind = 'machining'
  AND NOT config ? 'deliveryEveryMin';

COMMIT;
