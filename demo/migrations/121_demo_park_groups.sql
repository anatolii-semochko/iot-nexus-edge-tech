-- The park's groups named in the interface's languages (the user, 2027-01-01) - only those still named as seeded (117).
BEGIN;

UPDATE dashboard_cards c SET params = jsonb_set(c.params, '{groups}', (
  SELECT jsonb_agg(CASE WHEN n.name IS NULL OR g.value ? 'titles' THEN g.value ELSE g.value || jsonb_build_object('titles', n.titles) END ORDER BY g.ordinality)
  FROM jsonb_array_elements(c.params->'groups') WITH ORDINALITY g
  LEFT JOIN (VALUES
    ('Head office', '{"uk": "Головний офіс", "de": "Hauptsitz", "es": "Sede central"}'::jsonb),
    ('Clients', '{"uk": "Клієнти", "de": "Kunden", "es": "Clientes"}'::jsonb),
    ('Remote sites', '{"uk": "Віддалені об''єкти", "de": "Entfernte Standorte", "es": "Instalaciones remotas"}'::jsonb)) AS n(name, titles)
    ON n.name = g.value->>'name'))
WHERE c.component_key = 'aquarium.fleet' AND jsonb_array_length(COALESCE(c.params->'groups', '[]'::jsonb)) > 0;

COMMIT;
