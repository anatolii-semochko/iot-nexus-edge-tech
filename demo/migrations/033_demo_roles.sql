-- The demo's roles (iot AGENTS_TO_DO.md 2026-10-27 - roles as tables object x level; nexus-edge
-- migrations 095 / 096): the people's roles and the guest's package. Objects by their names (an
-- installation - a root node; a process with no node), never by ids. Levels: view / control / config.
-- People's roles:
--   energy-operator  - the energy field and its units operated, the Ledger and the weather viewed;
--   heating-operator - the heating plants, heat pumps, buffers, heaters, rooms operated, the Ledger and
--                      the weather viewed;
--   aquarium-keeper  - the aquariums, their lights and camera operated, the weather viewed, the library;
--   owner            - everything viewed, not an engineer's (no simulation);
--   engineer         - everything configured: processes, nodes, devices, the simulation, the library,
--                      logs and messages' settings, backups;
--   (Administrator - built in).
-- The guest's package - view only (the shared demo; a visitor changes nothing), each with its link name
-- for the site (`?account=<it>`): visitor (the weather and the aquariums only), energy, heating, owner,
-- engineer (with the simulation), admin (everything viewed; not the users - their names are private).
-- A new visitor starts as "Guest - Visitor". The guest leaves its earlier roles (migration 095 made
-- them from its groups - e.g. it was an energy operator; the roles stay for their people); its own role
-- is removed.
BEGIN;

CREATE FUNCTION pg_temp.objects(node_names text[], process_names text[]) RETURNS text[] LANGUAGE sql AS $$
  SELECT coalesce(array_agg(k), '{}') FROM (
    SELECT 'node:' || id AS k FROM nodes WHERE parent_id IS NULL AND name LIKE ANY (node_names)
    UNION
    SELECT 'process:' || id FROM processes WHERE node_id IS NULL AND name LIKE ANY (process_names)) x
$$;
CREATE FUNCTION pg_temp.rows(objects text[], levels jsonb) RETURNS jsonb LANGUAGE sql AS $$
  SELECT coalesce(jsonb_object_agg(o, levels), '{}'::jsonb) FROM unnest(objects) o
$$;

CREATE TEMP TABLE demo_sets (name text PRIMARY KEY, objects text[]) ON COMMIT DROP;
INSERT INTO demo_sets VALUES
  ('energy', pg_temp.objects(ARRAY['Field %', 'Battery %', 'Grid meter', 'Site consumption', 'Workshop roof PV %'], ARRAY['Energy Field'])),
  ('heating', pg_temp.objects(
     ARRAY['Heat Pump %', 'Buffer %', 'Hall heater %', 'Workshop heater %', 'Accounting', 'Bathroom', 'Bedroom', 'Children''s room %',
           'Facility staff', 'Guest WC', 'Kitchen-living room', 'Reception', 'Study', 'Technical department', 'Unit _.__'],
     ARRAY['House heating', 'Office building heating', 'Workshop heating', 'Hangar heating'])),
  ('aquariums', pg_temp.objects(
     ARRAY['Planted Aquascape', 'Cichlid Tank', 'Calm Tank', 'aquarium-light-control-panel-01', 'cichlid-light-panel', 'ai-camera-01',
           'alarm-annunciator-01'], ARRAY[]::text[])),
  ('ledger', pg_temp.objects(ARRAY[]::text[], ARRAY['Energy Ledger'])),
  ('weather', pg_temp.objects(ARRAY['weather-node-01'], ARRAY['Weather Node']));

CREATE FUNCTION pg_temp.set(n text) RETURNS text[] LANGUAGE sql AS $$ SELECT objects FROM demo_sets WHERE name = n $$;

CREATE TEMP TABLE demo_roles (key text, name text, rights jsonb, link_key text, guest boolean) ON COMMIT DROP;
INSERT INTO demo_roles VALUES
  ('energy-operator', 'Energy operator',
   pg_temp.rows(pg_temp.set('energy'), '["view", "control"]') || pg_temp.rows(pg_temp.set('ledger') || pg_temp.set('weather'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view", "control"], "section:logs": ["view"], "section:settings": ["view"]}', NULL, false),
  ('heating-operator', 'Heating operator',
   pg_temp.rows(pg_temp.set('heating'), '["view", "control"]') || pg_temp.rows(pg_temp.set('ledger') || pg_temp.set('weather'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view", "control"], "section:logs": ["view"], "section:settings": ["view"]}', NULL, false),
  ('aquarium-keeper', 'Aquarium keeper',
   pg_temp.rows(pg_temp.set('aquariums'), '["view", "control"]') || pg_temp.rows(pg_temp.set('weather'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view", "control"], "section:logs": ["view"], "section:library": ["view"], "section:settings": ["view"]}', NULL, false),
  ('owner', 'Owner',
   '{"*": ["view"], "section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"], "section:library": ["view"], "section:settings": ["view"]}', NULL, false),
  ('engineer', 'Engineer',
   '{"*": ["view", "control", "config"], "section:dashboard": ["view"], "section:ai": ["view", "control"], "section:logs": ["view", "config"],
     "section:library": ["view", "config"], "section:settings": ["view", "config"], "section:simulation": ["view"], "section:service": ["control"]}', NULL, false),
  ('guest-visitor', 'Guest - Visitor',
   pg_temp.rows(pg_temp.set('weather') || pg_temp.set('aquariums'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view"], "section:library": ["view"]}', 'visitor', true),
  ('guest-energy', 'Guest - Energy operator',
   pg_temp.rows(pg_temp.set('energy') || pg_temp.set('ledger') || pg_temp.set('weather'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"], "section:settings": ["view"]}', 'energy', true),
  ('guest-heating', 'Guest - Heating operator',
   pg_temp.rows(pg_temp.set('heating') || pg_temp.set('ledger') || pg_temp.set('weather'), '["view"]')
   || '{"section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"], "section:settings": ["view"]}', 'heating', true),
  ('guest-owner', 'Guest - Owner',
   '{"*": ["view"], "section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"], "section:library": ["view"], "section:settings": ["view"]}', 'owner', true),
  ('guest-engineer', 'Guest - Engineer (view)',
   '{"*": ["view"], "section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"], "section:library": ["view"], "section:settings": ["view"],
     "section:simulation": ["view"]}', 'engineer', true),
  ('guest-admin', 'Guest - Administrator (view)',
   '{"*": ["view"], "section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"], "section:library": ["view"], "section:settings": ["view"],
     "section:simulation": ["view"]}', 'admin', true);

-- a link name taken by another role - freed for the package (the site's links)
UPDATE roles SET link_key = NULL WHERE link_key IN (SELECT link_key FROM demo_roles WHERE link_key IS NOT NULL) AND key NOT IN (SELECT key FROM demo_roles);

INSERT INTO roles (key, name, system, rights, link_key)
SELECT key, name, false, rights, link_key FROM demo_roles
ON CONFLICT (key) DO UPDATE SET name = EXCLUDED.name, rights = EXCLUDED.rights, link_key = EXCLUDED.link_key, dashboard = NULL, updated_at = now();

-- the visitor's Dashboard: the weather and the aquariums
UPDATE roles SET dashboard = (
  WITH RECURSIVE t AS (
    SELECT id FROM dashboard_cards WHERE parent_id IS NULL AND (title = 'Aquariums' OR (title = 'Weather' AND type = 'component'))
    UNION ALL SELECT c.id FROM dashboard_cards c JOIN t ON c.parent_id = t.id)
  SELECT coalesce(jsonb_agg(id), '[]'::jsonb) FROM t)
WHERE key = 'guest-visitor';

-- the guest: the package only (out of its earlier roles; its own one removed)
DELETE FROM role_members WHERE user_id = (SELECT id FROM users WHERE username = 'guest');
INSERT INTO role_members (role_key, user_id)
SELECT d.key, u.id FROM demo_roles d, users u WHERE d.guest AND u.username = 'guest';
DELETE FROM roles r WHERE r.key = 'own-guest' AND NOT EXISTS (SELECT 1 FROM role_members m WHERE m.role_key = r.key);

UPDATE system_settings SET value = value || '{"defaultRole": "guest-visitor"}'::jsonb, updated_at = now() WHERE key = 'guest';

COMMIT;
