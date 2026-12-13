-- The demo's roles, round two (iot AGENTS_TO_DO.md 2026-10-28; nexus-edge access/usage.ts - an object is
-- a process with its nodes):
-- - the operators by their processes: one row "House heating" covers its pumps, buffers, heaters and
--   rooms (the installations the process uses), instead of a row each (the heating operator had 63 rows);
--   the weather - its process; the grid meter - its own row (no process names it);
-- - Users and Service on view for the guest's administrator (a visitor sees the functions; a real system
--   doesn't give these), Service on view for the guest's engineer;
-- - three more roles, each also in the guest's package (view only, a link name for the site):
--   lease-manager - the Energy Ledger (the tenants, the cost accounts), the field and the weather viewed;
--   tenant        - their own premises only (Unit 2.01 - the room and its meter): the room operated
--                   (its temperature), the meter viewed;
--   dispatcher    - everything viewed and the messages - watches the whole site, changes nothing.
BEGIN;

CREATE FUNCTION pg_temp.process(n text) RETURNS text LANGUAGE sql AS $$
  SELECT 'process:' || id FROM processes WHERE node_id IS NULL AND name = n
$$;
CREATE FUNCTION pg_temp.node(n text) RETURNS text LANGUAGE sql AS $$
  SELECT 'node:' || id FROM nodes WHERE parent_id IS NULL AND name = n
$$;
CREATE FUNCTION pg_temp.rows(objects text[], levels jsonb) RETURNS jsonb LANGUAGE sql AS $$
  SELECT coalesce(jsonb_object_agg(o, levels), '{}'::jsonb) FROM unnest(objects) o WHERE o IS NOT NULL
$$;

CREATE TEMP TABLE demo_sets (name text PRIMARY KEY, objects text[]) ON COMMIT DROP;
INSERT INTO demo_sets VALUES
  ('energy', ARRAY[pg_temp.process('Energy Field'), pg_temp.node('Grid meter')]),
  ('heating', ARRAY[pg_temp.process('House heating'), pg_temp.process('Office building heating'),
                    pg_temp.process('Workshop heating'), pg_temp.process('Hangar heating')]),
  ('ledger', ARRAY[pg_temp.process('Energy Ledger')]),
  ('weather', ARRAY[pg_temp.process('Weather Node')]),
  ('tenant-room', ARRAY[pg_temp.node('Unit 2.01')]),
  ('tenant-meter', ARRAY[pg_temp.node('Unit 2.01 meter')]);

CREATE FUNCTION pg_temp.set(n text) RETURNS text[] LANGUAGE sql AS $$ SELECT objects FROM demo_sets WHERE name = n $$;

-- the operators: their processes' rows instead of the installations' (the rest of each role stays)
UPDATE roles SET rights = v.rights || (SELECT coalesce(jsonb_object_agg(k, l), '{}'::jsonb) FROM jsonb_each(roles.rights) e(k, l) WHERE k LIKE 'section:%'),
       updated_at = now()
FROM (VALUES
  ('energy-operator', pg_temp.rows(pg_temp.set('energy'), '["view", "control"]') || pg_temp.rows(pg_temp.set('ledger') || pg_temp.set('weather'), '["view"]')),
  ('heating-operator', pg_temp.rows(pg_temp.set('heating'), '["view", "control"]') || pg_temp.rows(pg_temp.set('ledger') || pg_temp.set('weather'), '["view"]')),
  ('aquarium-keeper', (SELECT coalesce(jsonb_object_agg(k, l), '{}'::jsonb) FROM roles r, jsonb_each(r.rights) e(k, l)
                        WHERE r.key = 'aquarium-keeper' AND k LIKE 'node:%' AND k <> (SELECT 'node:' || id FROM nodes WHERE parent_id IS NULL AND name = 'weather-node-01'))
                      || pg_temp.rows(pg_temp.set('weather'), '["view"]')),
  ('guest-energy', pg_temp.rows(pg_temp.set('energy') || pg_temp.set('ledger') || pg_temp.set('weather'), '["view"]')),
  ('guest-heating', pg_temp.rows(pg_temp.set('heating') || pg_temp.set('ledger') || pg_temp.set('weather'), '["view"]')),
  ('guest-visitor', (SELECT coalesce(jsonb_object_agg(k, l), '{}'::jsonb) FROM roles r, jsonb_each(r.rights) e(k, l)
                      WHERE r.key = 'guest-visitor' AND k LIKE 'node:%' AND k <> (SELECT 'node:' || id FROM nodes WHERE parent_id IS NULL AND name = 'weather-node-01'))
                    || pg_temp.rows(pg_temp.set('weather'), '["view"]'))
) AS v (key, rights)
WHERE roles.key = v.key;

-- the guest's administrator and engineer: Users / Service on view
UPDATE roles SET rights = rights || '{"section:users": ["view"], "section:service": ["view"]}', updated_at = now() WHERE key = 'guest-admin';
UPDATE roles SET rights = rights || '{"section:service": ["view"]}', updated_at = now() WHERE key = 'guest-engineer';

-- three more roles, and their guest's versions
CREATE TEMP TABLE demo_roles (key text, name text, rights jsonb, link_key text, guest boolean, pages jsonb) ON COMMIT DROP;
INSERT INTO demo_roles VALUES
  ('lease-manager', 'Lease manager',
   pg_temp.rows(pg_temp.set('ledger'), '["view", "control"]') || pg_temp.rows(pg_temp.process('Energy Field') || pg_temp.set('weather'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view", "control"], "section:logs": ["view"]}', NULL, false,
   '["dashboard", "ai-assistant", "docs", "messages"]'),
  ('tenant', 'Tenant (Unit 2.01)',
   pg_temp.rows(pg_temp.set('tenant-room'), '["view", "control"]') || pg_temp.rows(pg_temp.set('tenant-meter') || pg_temp.set('weather'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view"]}', NULL, false,
   '["dashboard", "ai-assistant", "messages"]'),
  ('dispatcher', 'Dispatcher',
   '{"*": ["view"], "section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"], "section:settings": ["view"]}', NULL, false,
   '["dashboard", "ai-assistant", "nodes", "devices", "processes", "live-events", "logs", "docs", "messages"]'),
  ('guest-lease-manager', 'Guest - Lease manager',
   pg_temp.rows(pg_temp.set('ledger') || pg_temp.process('Energy Field') || pg_temp.set('weather'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"]}', 'lease', true,
   '["dashboard", "ai-assistant", "docs"]'),
  ('guest-tenant', 'Guest - Tenant (Unit 2.01)',
   pg_temp.rows(pg_temp.set('tenant-room') || pg_temp.set('tenant-meter') || pg_temp.set('weather'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view"]}', 'tenant', true,
   '["dashboard", "ai-assistant"]'),
  ('guest-dispatcher', 'Guest - Dispatcher',
   '{"*": ["view"], "section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"], "section:settings": ["view"]}', 'dispatcher', true,
   '["dashboard", "ai-assistant", "nodes", "devices", "processes", "live-events", "logs", "docs"]');

-- a link name taken by another role - freed for the package (the site's links)
UPDATE roles SET link_key = NULL WHERE link_key IN (SELECT link_key FROM demo_roles WHERE link_key IS NOT NULL) AND key NOT IN (SELECT key FROM demo_roles);

INSERT INTO roles (key, name, system, rights, link_key, pages)
SELECT key, name, false, rights, link_key, pages FROM demo_roles
ON CONFLICT (key) DO UPDATE SET name = EXCLUDED.name, rights = EXCLUDED.rights, link_key = EXCLUDED.link_key, pages = EXCLUDED.pages, updated_at = now();

INSERT INTO role_members (role_key, user_id)
SELECT d.key, u.id FROM demo_roles d, users u WHERE d.guest AND u.username = 'guest'
ON CONFLICT DO NOTHING;

COMMIT;
