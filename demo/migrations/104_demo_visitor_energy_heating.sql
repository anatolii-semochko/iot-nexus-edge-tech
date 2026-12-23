-- The guest visitor sees the energy and the heating too (the user, 2026-12-23): the demo's bare address (a LinkedIn
-- card, the README, a typed URL) opens as "Guest - Visitor", and a visitor never switches the role - it saw only
-- the weather, the aquariums and the metal shop. Its rights get the guest energy and heating operators' objects
-- (their processes and nodes, view only - the Energy Field, the Grid meter, the Ledger, the four heating
-- processes), its card list the Energy and Heating folders with every card under them. Its pages stay the
-- Dashboard only. Idempotent.
BEGIN;

-- the objects (no sections) of the two guest operators, view only
UPDATE roles
   SET rights = rights || (
         SELECT coalesce(jsonb_object_agg(k, '["view"]'::jsonb), '{}'::jsonb)
           FROM roles r, jsonb_object_keys(r.rights) k
          WHERE r.key IN ('guest-energy', 'guest-heating') AND k NOT LIKE 'section:%' AND NOT roles.rights ? k),
       updated_at = now()
 WHERE key = 'guest-visitor';

-- the Energy and Heating folders and everything under them in the visitor's card list
UPDATE roles
   SET dashboard = dashboard || (
         WITH RECURSIVE t AS (
           SELECT id FROM dashboard_cards WHERE parent_id IS NULL AND title IN ('Energy', 'Heating')
           UNION ALL SELECT c.id FROM dashboard_cards c JOIN t ON c.parent_id = t.id)
         SELECT coalesce(jsonb_agg(t.id), '[]'::jsonb) FROM t WHERE NOT roles.dashboard @> to_jsonb(t.id)),
       updated_at = now()
 WHERE key = 'guest-visitor' AND dashboard IS NOT NULL;

COMMIT;
