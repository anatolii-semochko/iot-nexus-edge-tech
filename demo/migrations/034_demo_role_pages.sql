-- The demo roles' pages (iot AGENTS_TO_DO.md 2026-10-27; nexus-edge migration 097): an owner, an
-- operator and a visitor work on the Dashboard - no Nodes / Devices / Processes / Simulator pages (their
-- rights still let the Dashboard read them); some get the library and the docs; the engineer - every
-- page. "messages" - the header's messages: the people's roles yes, the guest's no. Only the Dashboard -
-- no menu at all (the visitor). The AI Assistant's page - where the role talks to it.
BEGIN;

UPDATE roles SET pages = v.pages, updated_at = now()
FROM (VALUES
  ('energy-operator',  '["dashboard", "ai-assistant", "docs", "messages"]'::jsonb),
  ('heating-operator', '["dashboard", "ai-assistant", "docs", "messages"]'::jsonb),
  ('aquarium-keeper',  '["dashboard", "ai-assistant", "library", "docs", "messages"]'::jsonb),
  ('owner',            '["dashboard", "ai-assistant", "library", "docs", "messages"]'::jsonb),
  ('engineer',         NULL::jsonb),
  ('guest-visitor',    '["dashboard"]'::jsonb),
  ('guest-energy',     '["dashboard", "ai-assistant", "docs"]'::jsonb),
  ('guest-heating',    '["dashboard", "ai-assistant", "docs"]'::jsonb),
  ('guest-owner',      '["dashboard", "ai-assistant", "library", "docs"]'::jsonb),
  ('guest-engineer',   '["dashboard", "ai-assistant", "nodes", "devices", "simulator", "processes", "live-events", "logs", "service", "users", "library", "docs"]'::jsonb),
  ('guest-admin',      '["dashboard", "ai-assistant", "nodes", "devices", "simulator", "processes", "live-events", "logs", "service", "users", "library", "docs"]'::jsonb)
) AS v (key, pages)
WHERE roles.key = v.key;

COMMIT;
