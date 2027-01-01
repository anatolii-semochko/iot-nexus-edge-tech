-- The notifications (iot AGENTS_TO_DO.md 2027-01-01; Rasbora docs/NOTIFICATIONS.md): a mail server and a dispatcher's
-- webhook at addresses that don't exist (example.org), two people who are told of problems and one who is told when nobody
-- takes one. The demo sends nothing outside (NOTIFY_SEND=off in docker-compose.yml) - what would go is listed in Service ->
-- Config -> Notifications. The page is shown to the roles that look after something.
BEGIN;

INSERT INTO notify_channels (type, name, settings)
SELECT v.type, v.name, v.settings::jsonb FROM (VALUES
  ('email', 'Rasbora Demo', '{"host": "mail.example.org", "port": 587, "security": "starttls", "user": "", "from": "demo@example.org"}'),
  ('webhook', 'Dispatch centre', '{"url": "https://dispatch.example.org/rasbora", "level": "error", "holdMin": 5}')
) AS v (type, name, settings)
WHERE NOT EXISTS (SELECT 1 FROM notify_channels c WHERE c.type = v.type);

UPDATE users SET email = v.email FROM (VALUES
  ('m.schneider', 'm.schneider@example.org'), ('m.klein', 'm.klein@example.org'), ('t.becker', 't.becker@example.org')) AS v (username, email)
WHERE users.username = v.username AND users.email IS NULL;

INSERT INTO notify_people (user_id, settings)
SELECT u.id, v.settings::jsonb FROM (VALUES
  ('m.schneider', '{"enabled": true, "email": true, "telegram": true, "level": "warning", "objects": null, "holdMin": 15, "quiet": {"from": "22:00", "to": "07:00", "errorsToo": false}, "over": true, "digestAt": "08:00"}'),
  ('m.klein', '{"enabled": true, "email": true, "telegram": true, "level": "error", "objects": null, "holdMin": 5, "quiet": null, "over": true, "digestAt": null}')
) AS v (username, settings) JOIN users u ON u.username = v.username
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO system_settings (key, value)
SELECT 'notify.settings', jsonb_build_object('name', 'Rasbora Demo', 'publicUrl', null, 'escalate', jsonb_build_object('afterMin', 60, 'to', jsonb_build_array(u.id)))
FROM users u WHERE u.username = 't.becker'
ON CONFLICT (key) DO NOTHING;

UPDATE roles SET pages = pages || '["notifications"]'
WHERE jsonb_typeof(pages) = 'array' AND NOT pages ? 'notifications'
  AND key IN ('energy-operator', 'heating-operator', 'aquarium-keeper', 'owner', 'guest-owner', 'guest-engineer', 'guest-admin', 'guest-service-technician', 'guest-dispatcher');

COMMIT;
