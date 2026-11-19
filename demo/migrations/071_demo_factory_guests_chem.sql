-- The demo's metal shop for the guests: the chemistry and wastewater process (070) - viewed by every guest role
-- without the full view, as 068 gave the shop's other processes (the panel reads its figures; without them the
-- zone stays the mockup's). Idempotent.
BEGIN;

UPDATE roles
   SET rights = rights || (
         SELECT coalesce(jsonb_object_agg('process:' || p.id, '["view"]'::jsonb), '{}'::jsonb)
           FROM processes p
          WHERE p.kind = 'chem-wastewater'),
       updated_at = now()
 WHERE key LIKE 'guest%' AND NOT rights ? '*';

COMMIT;
