-- The demo has no hardware - every node runs on the internal simulation
-- (the aquarium project seeds its light, panel, weather and annunciator
-- nodes as real hardware; there a person switches them). Without it the
-- light's simulation stays idle and every channel reports 0 W actual (a
-- "target vs actual" error per channel).
UPDATE nodes SET simulated = true WHERE NOT simulated;
