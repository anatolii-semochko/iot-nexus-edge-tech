-- The demo's fleet (nexus-edge-tech/demo - B2, iot AGENTS_TO_DO.md
-- 2026-10-17): the aquarium project's migrations (the first root) seed its
-- test fleet of ten aquariums and the hardware nodes of a real enclosure;
-- the demo keeps three aquariums from the bare minimum to the full kit and
-- only simulated equipment:
-- - Planted Tank (aquarium-control-01) - the full kit: CO2, water quality,
--   dosing, the main light and its panel;
-- - Community Tank (aquarium-control-07) - the base node's whole set;
-- - Betta Bowl (aquarium-control-04) - one internal filter.
-- Removed: the other seven aquariums with their modules, the Raspberry Pi's
-- Control Node (a CAN board - no bus on a demo server) with its process.
-- By seed_key, never by id; idempotent (a second run finds nothing); one
-- transaction (the temp tables live until its commit).

BEGIN;

CREATE TEMP TABLE demo_removed_nodes ON COMMIT DROP AS
WITH RECURSIVE tree AS (
  SELECT id FROM nodes WHERE seed_key IN (
    'aquarium-control-02', 'aquarium-control-03', 'aquarium-control-05', 'aquarium-control-06',
    'aquarium-control-08', 'aquarium-control-09', 'aquarium-control-10', 'control-node-01')
  UNION ALL
  SELECT n.id FROM nodes n JOIN tree t ON n.parent_id = t.id
)
SELECT id FROM tree;

CREATE TEMP TABLE demo_removed_processes ON COMMIT DROP AS
SELECT id FROM processes
WHERE node_id IN (SELECT id FROM demo_removed_nodes)
   OR kind = 'control-node';

-- the Dashboard's cards of those processes (their process_id would be unset otherwise)
DELETE FROM dashboard_cards WHERE process_id IN (SELECT id FROM demo_removed_processes);
DELETE FROM processes WHERE id IN (SELECT id FROM demo_removed_processes);
DELETE FROM devices WHERE node_id IN (SELECT id FROM demo_removed_nodes);
-- children before parents
DELETE FROM nodes WHERE id IN (SELECT id FROM demo_removed_nodes) AND parent_id IS NOT NULL;
DELETE FROM nodes WHERE id IN (SELECT id FROM demo_removed_nodes);

COMMIT;
