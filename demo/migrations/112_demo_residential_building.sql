-- The estate's house on the Dashboard is "Residential Building" everywhere, as on the public demo (renamed there by
-- hand, 2026-12; the user, 2026-12-31): the card's own title and the German and Spanish ones. The Ukrainian title is
-- migration 093's. A title someone has changed since is left alone. Idempotent.
UPDATE dashboard_cards
   SET title = 'Residential Building',
       titles = titles
         || CASE WHEN titles ->> 'de' = 'Haus des Besitzers' THEN '{"de": "Wohnhaus"}'::jsonb ELSE '{}'::jsonb END
         || CASE WHEN titles ->> 'es' = 'Casa del propietario' THEN '{"es": "Edificio residencial"}'::jsonb ELSE '{}'::jsonb END,
       updated_at = now()
 WHERE type = 'folder' AND title = 'Owner''s house';
