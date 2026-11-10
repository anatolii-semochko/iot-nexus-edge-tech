-- The Dashboard navigator without its "Navigator" title (the user, 2026-11-10 - plain tabs say what it is).
UPDATE dashboard_cards
SET frame = coalesce(frame, '{}'::jsonb) || '{"title": false}'::jsonb, updated_at = now()
WHERE component_key = 'demo.navigator' AND coalesce(frame->>'title', '') <> 'false';
