-- The platform's new name in the demo's data (2026-12-28: Nexus Edge -> Rasbora): the buses' descriptions and the
-- Sparkplug B group - the edge node is spBv1.0/RasboraDemo/<type>/MetalShop from now on (a host sees it as a new
-- group). The EdgeX profiles (NexusEdge-*) keep their names: the devices and their history refer to them. Idempotent.
BEGIN;

UPDATE buses SET description = replace(description, 'Nexus Edge', 'Rasbora') WHERE description LIKE '%Nexus Edge%';

UPDATE processes SET config = jsonb_set(config, '{groupId}', '"RasboraDemo"')
WHERE kind = 'sparkplug-b' AND config ->> 'groupId' = 'NexusEdgeDemo';

COMMIT;
