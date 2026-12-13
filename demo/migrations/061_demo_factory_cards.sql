-- The small metal shop (the demo's complex, iot AGENTS_TO_DO.md 2026-11-17/18), step 1 - its panel as a
-- mockup: a "Factory" folder on the Dashboard's top level and the shop's card in it (the core's
-- metal-shop package, the component metalShop.panel). Once - not when a Factory folder is already there.
WITH folder AS (
  INSERT INTO dashboard_cards (parent_id, position, type, title, titles, layout)
  SELECT NULL, COALESCE(MAX(position) + 1, 0), 'folder', 'Factory',
         '{"uk": "Фабрика", "de": "Fabrik", "es": "Fábrica"}'::jsonb, 'blocks'
    FROM dashboard_cards
   WHERE parent_id IS NULL
  -- an aggregate without GROUP BY gives a row even when WHERE matches none - the guard in HAVING
  HAVING NOT EXISTS (SELECT 1 FROM dashboard_cards WHERE parent_id IS NULL AND title = 'Factory')
  RETURNING id
)
INSERT INTO dashboard_cards (parent_id, position, type, title, titles, component_key, view, preview)
SELECT id, 0, 'avatar', 'Metal shop',
       '{"uk": "Металообробний цех", "de": "Metallwerkstatt", "es": "Taller de metal"}'::jsonb,
       'metalShop.panel', 'fit-width', 'auto'
  FROM folder;
