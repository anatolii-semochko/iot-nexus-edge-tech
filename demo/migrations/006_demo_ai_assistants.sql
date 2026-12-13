-- The demo's AI assistants: the whole system, the Planted Tank and the main
-- light (processes by name). The default AI connection - the one imported
-- from .env OPENAI_* at the api's start, before the project migrations run
-- (an instance without a connection is off); changes need a
-- confirmation, installing packages is off - visitors get the reading tools
-- only anyway (B1.3). Only where none is set up yet.
INSERT INTO ai_instances (instance_key, process_id, connection_id, access, logs)
SELECT k.key, p.id, (SELECT id FROM ai_connections WHERE is_default AND enabled ORDER BY id LIMIT 1), i.access::jsonb, true
FROM (VALUES
  ('nexus-edge', NULL, '{"read": true, "config": "confirm", "report": false, "control": "confirm", "install": "off"}'),
  (NULL, 'Planted Tank Control', '{"read": true, "config": "confirm", "report": false, "control": "confirm", "install": "off"}'),
  (NULL, 'Aquarium Light Control', '{"read": true, "config": "confirm", "report": false, "control": "confirm", "install": "off"}')
) AS i (key, process_name, access)
LEFT JOIN processes p ON p.name = i.process_name
CROSS JOIN LATERAL (SELECT coalesce(i.key, 'process:' || p.id) AS key) k
WHERE (i.process_name IS NULL OR p.id IS NOT NULL)
  AND NOT EXISTS (SELECT 1 FROM ai_instances);
