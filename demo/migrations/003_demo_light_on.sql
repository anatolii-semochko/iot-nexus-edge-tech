-- The demo's main light is on with a daily energy budget (the aquarium
-- project leaves both to a person; the light process stays dark without
-- them): lightOn, whDay 600 Wh - only where not set yet.
UPDATE processes
SET config = jsonb_build_object('lightOn', true, 'whDay', 600) || config
WHERE kind = 'aquarium-light-control';
