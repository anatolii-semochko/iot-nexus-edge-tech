-- The demo's metal shop: the baths' dosing seen often (the user, 2026-11-20: "частіше додавання хімії"). Each band
-- narrowed to about one bar's drag-out (the pump tops a bath up after every bar lifted out of it - the
-- chem-wastewater process counts a lift when it happens), the pumps slower (a dose runs 20-50 s - long enough to
-- see on the panel). Per bath: band = 0.8 x (target x drag-out / volume). Idempotent.
BEGIN;

UPDATE processes
   SET config = jsonb_set(config, '{dosing}', (
         SELECT jsonb_agg(d || CASE d->>'tank'
                  WHEN 'acid' THEN jsonb_build_object('bandGl', 0.15, 'pumpLMin', 0.5)
                  WHEN 'caustic' THEN jsonb_build_object('bandGl', 0.05, 'pumpLMin', 0.3)
                  WHEN 'degreaser' THEN jsonb_build_object('bandGl', 0.05, 'pumpLMin', 0.3)
                  WHEN 'dye' THEN jsonb_build_object('bandGl', 0.005, 'pumpLMin', 0.1)
                  WHEN 'seal' THEN jsonb_build_object('bandGl', 0.008, 'pumpLMin', 0.1)
                  ELSE '{}'::jsonb END)
           FROM jsonb_array_elements(config->'dosing') d)),
       updated_at = now()
 WHERE kind = 'chem-wastewater' AND jsonb_typeof(config->'dosing') = 'array';

COMMIT;
