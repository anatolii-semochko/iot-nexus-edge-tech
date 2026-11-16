-- The guests' AI conversations kept for the owner's own analysis (the user, 2026-11-16): private - a guest
-- sees only their own, no longer the other guests' - and never removed by the nightly guest cleanup (the
-- whole-day span of 032 dropped them every night). An off-topic turn is still not kept (relevantOnly).
UPDATE system_settings
   SET value = (value - 'retentionDays') || '{"conversations": "private", "retentionDays": null}'::jsonb,
       updated_at = now()
 WHERE key = 'guest';
