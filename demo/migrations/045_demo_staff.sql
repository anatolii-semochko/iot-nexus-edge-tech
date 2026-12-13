-- The demo's staff (iot AGENTS_TO_DO.md 2026-11-06, stage 1 of the week's plan):
-- - a role "Service technician" - every package's installations viewed, operated and configured
--   (maintenance, calibrations, tests), no simulation (the engineer keeps it) and no Service section
--   (backups, the system's settings); its pages - the working ones, no Simulator;
-- - its guest's version (view only, link name `service`);
-- - one fictional person per people's role, so the Users page and the logs show a staff, not only the
--   built-in accounts. They cannot sign in (no password - a hash bcrypt never matches); the admin may give
--   one a password in Users. The service technician's account is the one the demo's maintenance process
--   acts for (stage 2).
BEGIN;

CREATE TEMP TABLE demo_roles (key text, name text, rights jsonb, link_key text, guest boolean, pages jsonb) ON COMMIT DROP;
INSERT INTO demo_roles VALUES
  ('service-technician', 'Service technician',
   '{"*": ["view", "control", "config"], "section:dashboard": ["view"], "section:ai": ["view", "control"], "section:logs": ["view"],
     "section:library": ["view"], "section:settings": ["view"]}', NULL, false,
   '["dashboard", "ai-assistant", "nodes", "devices", "processes", "live-events", "logs", "library", "docs", "messages"]'),
  ('guest-service-technician', 'Guest - Service technician',
   '{"*": ["view"], "section:dashboard": ["view"], "section:ai": ["view"], "section:logs": ["view"], "section:library": ["view"],
     "section:settings": ["view"]}', 'service', true,
   '["dashboard", "ai-assistant", "nodes", "devices", "processes", "live-events", "logs", "library", "docs"]');

-- a link name taken by another role - freed for the package (the site's links)
UPDATE roles SET link_key = NULL WHERE link_key IN (SELECT link_key FROM demo_roles WHERE link_key IS NOT NULL) AND key NOT IN (SELECT key FROM demo_roles);

INSERT INTO roles (key, name, system, rights, link_key, pages)
SELECT key, name, false, rights, link_key, pages FROM demo_roles
ON CONFLICT (key) DO UPDATE SET name = EXCLUDED.name, rights = EXCLUDED.rights, link_key = EXCLUDED.link_key, pages = EXCLUDED.pages, updated_at = now();

INSERT INTO role_members (role_key, user_id)
SELECT d.key, u.id FROM demo_roles d, users u WHERE d.guest AND u.username = 'guest'
ON CONFLICT DO NOTHING;

-- the staff: one person per people's role (an existing username is kept as it is)
CREATE TEMP TABLE demo_staff (username text, display_name text, role_key text) ON COMMIT DROP;
INSERT INTO demo_staff VALUES
  ('j.weber', 'Jonas Weber', 'energy-operator'),
  ('l.hoffmann', 'Lena Hoffmann', 'heating-operator'),
  ('m.schneider', 'Mila Schneider', 'aquarium-keeper'),
  ('t.becker', 'Thomas Becker', 'owner'),
  ('d.wagner', 'Daniel Wagner', 'engineer'),
  ('m.klein', 'Markus Klein', 'service-technician'),
  ('s.fischer', 'Sabine Fischer', 'lease-manager'),
  ('e.yilmaz', 'Emre Yilmaz', 'tenant'),
  ('k.wolf', 'Katrin Wolf', 'dispatcher');

INSERT INTO users (username, password_hash, display_name, roles, active)
SELECT username, '!no-sign-in', display_name, '{}', true FROM demo_staff
ON CONFLICT (username) DO NOTHING;

INSERT INTO role_members (role_key, user_id)
SELECT s.role_key, u.id FROM demo_staff s JOIN users u ON u.username = s.username
WHERE EXISTS (SELECT 1 FROM roles r WHERE r.key = s.role_key)
ON CONFLICT DO NOTHING;

COMMIT;
