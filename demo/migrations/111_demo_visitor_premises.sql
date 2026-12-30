-- The guest visitor sees the Premises too (the user, 2026-12-31): the role has its own card list, and the folder
-- with the buildings (the residential building, the office building, the workshop, the hangar) was not in it, so the
-- Dashboard's Navigator had no buildings on the demo's bare address. The list gets the folder with every card under
-- it. The rights stay: the heating, the energy, the aquariums are already on view (migration 104). Idempotent.
UPDATE roles
   SET dashboard = dashboard || (
         WITH RECURSIVE t AS (
           SELECT id FROM dashboard_cards WHERE parent_id IS NULL AND title = 'Premises'
           UNION ALL SELECT c.id FROM dashboard_cards c JOIN t ON c.parent_id = t.id)
         SELECT coalesce(jsonb_agg(t.id), '[]'::jsonb) FROM t WHERE NOT roles.dashboard @> to_jsonb(t.id)),
       updated_at = now()
 WHERE key = 'guest-visitor' AND dashboard IS NOT NULL;
