-- The demo's Siesta, Winter Day and Summer Day curves (migrations 048, 049) at the luminaire's own scale
-- (the user, 2026-11-10 - in the curve and day editors they lay flat near zero): their 27 W peak, copied
-- from "Demo Day", is a tenth of the light's ceiling the editors draw every curve against. Scaled to an
-- 85 W peak - the most the periods' spectra allow without clipping a channel (60 W a channel, the largest
-- share 70 %: 60 / 0.7 = 85.7 W), so no template is flagged; the shape unchanged, the day's dose still the
-- Wh/day target. Only curves still at the old peak.
BEGIN;

UPDATE power_curves c
SET points = (
      SELECT jsonb_agg(jsonb_build_object('minute', (p->>'minute')::int,
                                          'powerWatts', round((p->>'powerWatts')::numeric * 85 / 27, 1))
                       ORDER BY (p->>'minute')::int)
      FROM jsonb_array_elements(c.points) p),
    updated_at = now()
FROM processes pr
WHERE pr.id = c.process_id AND pr.kind = 'aquarium-light-control' AND pr.name = 'Planted Aquascape Light'
  AND c.name IN ('Siesta', 'Winter Day', 'Summer Day')
  AND (SELECT max((p->>'powerWatts')::numeric) FROM jsonb_array_elements(c.points) p) <= 27.5;

COMMIT;
