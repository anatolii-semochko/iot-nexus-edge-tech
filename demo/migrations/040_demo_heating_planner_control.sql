-- The heating plan's strategies (iot AGENTS_TO_DO.md 2026-10-29, P3; nexus-edge heating-planner): a role
-- that operates a heating (control on any heating-control process) switches the plan's strategy too -
-- control on the planner (its commands setStrategy / setSelection). Only once.
BEGIN;

UPDATE roles r SET rights = r.rights || jsonb_build_object('process:' || p.id, '["view", "control"]'::jsonb), updated_at = now()
FROM processes p
WHERE p.kind = 'heating-planner'
  AND NOT (r.rights -> ('process:' || p.id)) ? 'control'
  AND EXISTS (
    SELECT 1 FROM processes h
    WHERE h.kind = 'heating-control' AND (r.rights -> ('process:' || h.id)) ? 'control'
  );

COMMIT;
