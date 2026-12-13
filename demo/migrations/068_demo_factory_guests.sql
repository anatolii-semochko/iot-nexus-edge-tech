-- The demo's metal shop for the guests (the user, 2026-11-19: "Фабрику гостям показувати"): the Factory folder
-- and its cards in the guest visitor's card list (the other guest roles see every card), and every guest role
-- without the full view - the view of the shop's processes (the panel reads their figures; without them the
-- zones stay the mockup's). Idempotent.
BEGIN;

UPDATE roles
   SET dashboard = dashboard || (
         SELECT coalesce(jsonb_agg(c.id), '[]'::jsonb)
           FROM dashboard_cards c
          WHERE (c.parent_id IS NULL AND c.title = 'Factory'
                 OR c.parent_id IN (SELECT id FROM dashboard_cards WHERE parent_id IS NULL AND title = 'Factory'))
            AND NOT roles.dashboard @> to_jsonb(c.id)),
       updated_at = now()
 WHERE key = 'guest-visitor' AND dashboard IS NOT NULL;

UPDATE roles
   SET rights = rights || (
         SELECT coalesce(jsonb_object_agg('process:' || p.id, '["view"]'::jsonb), '{}'::jsonb)
           FROM processes p
          WHERE p.kind IN ('metal-shop', 'machining', 'anodizing-line', 'drying-oven', 'quality-control', 'shop-utilities')),
       updated_at = now()
 WHERE key LIKE 'guest%' AND NOT rights ? '*';

COMMIT;
