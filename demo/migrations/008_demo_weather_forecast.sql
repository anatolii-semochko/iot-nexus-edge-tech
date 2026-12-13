-- The demo's weather follows a real forecast (Open-Meteo, the weather-control
-- package): the demo's site - a small German business (iot AGENTS_TO_DO.md
-- 2026-10-19) - placed provisionally at Kassel (central Germany: wind and
-- sun both). Hourly fetches; the simulated weather node follows the
-- forecast every 5 minutes. Only where no location is set yet.
UPDATE processes
SET config = config || jsonb_build_object(
  'forecast', jsonb_build_object('latitude', 51.3127, 'longitude', 9.4797, 'place', 'Kassel', 'refreshMinutes', 60, 'days', 3),
  'simulation', jsonb_build_object('followForecast', true, 'intervalSeconds', 300))
WHERE kind = 'weather-control'
  AND NOT (config ? 'forecast');
